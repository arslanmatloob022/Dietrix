#!/usr/bin/env bash
# Install deploy/nginx/dietrix.conf on the EC2 server and verify it.
#
# Run on the server, from the repo checkout:
#   cd ~/Dietrix && git pull origin main && sudo bash deploy/nginx/install.sh
#
# The site root is this checkout's dist/ folder, wherever the repo lives.
#
# What it does:
#   1. Checks the build output and the dietrixfit.com TLS certificate exist.
#   2. Drops the retired dietrix.fit HTTPS block if that domain has no
#      certificate (nginx refuses to start with a missing certificate file).
#   3. Backs up and disables any other enabled site that serves
#      dietrixfit.com (the old SPA-fallback config). Other sites on the
#      server, and the default site, are left alone.
#   4. Installs the config, runs `nginx -t`, and rolls everything back if the
#      test fails. Only then reloads nginx.
#   5. Checks the URL policy against this server directly (bypassing
#      Cloudflare) and prints PASS/FAIL per rule.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
SRC_CONF="$REPO_DIR/deploy/nginx/dietrix.conf"
DIST_DIR="$REPO_DIR/dist"
AVAILABLE="/etc/nginx/sites-available/dietrix.conf"
ENABLED="/etc/nginx/sites-enabled/dietrix.conf"
BACKUP_DIR="/etc/nginx/backup-$(date +%Y%m%d-%H%M%S)"
CERT_MAIN="/etc/letsencrypt/live/dietrixfit.com/fullchain.pem"
CERT_OLD="/etc/letsencrypt/live/dietrix.fit/fullchain.pem"

[ "$(id -u)" -eq 0 ] || { echo "Run with sudo."; exit 1; }
command -v nginx >/dev/null || { echo "nginx is not installed: sudo apt install -y nginx"; exit 1; }
[ -f "$SRC_CONF" ] || { echo "Missing $SRC_CONF"; exit 1; }

if [ ! -f "$DIST_DIR/index.html" ] || [ ! -f "$DIST_DIR/404/index.html" ]; then
  echo "No built site at $DIST_DIR (expected index.html and 404/index.html)."
  echo "Run 'pnpm install && pnpm run build' in $REPO_DIR, or check that dist/ is committed and pulled."
  exit 1
fi

if [ ! -f "$CERT_MAIN" ]; then
  echo "No certificate at $CERT_MAIN. Issue one first, for example:"
  echo "  sudo apt install -y certbot python3-certbot-nginx"
  echo "  sudo certbot certonly --nginx -d dietrixfit.com -d www.dietrixfit.com"
  exit 1
fi

mkdir -p "$BACKUP_DIR"
TMP_CONF="$(mktemp)"
# Point root at this checkout instead of the template's /var/www path.
sed "s#root /var/www/dietrix/dist;#root $DIST_DIR;#" "$SRC_CONF" > "$TMP_CONF"

if [ ! -f "$CERT_OLD" ]; then
  echo "No dietrix.fit certificate: leaving out the retired-domain HTTPS block."
  # Remove the one `server { ... }` block whose server_name is dietrix.fit.
  awk '
    /^server \{/ { buf=$0 "\n"; inblock=1; next }
    inblock { buf=buf $0 "\n"; if ($0 ~ /^\}/) { if (buf !~ /server_name dietrix\.fit www\.dietrix\.fit;/) printf "%s", buf; inblock=0; buf="" } next }
    { print }
  ' "$TMP_CONF" > "$TMP_CONF.stripped" && mv "$TMP_CONF.stripped" "$TMP_CONF"
fi

# Disable other enabled configs that serve the same hosts.
# Each moved path is recorded so a failed test can put it back exactly.
: > "$BACKUP_DIR/moved.list"
for f in /etc/nginx/sites-enabled/* /etc/nginx/conf.d/*.conf; do
  [ -e "$f" ] || [ -L "$f" ] || continue
  [ "$f" = "$ENABLED" ] && continue
  if grep -qE 'server_name[^;]*(dietrixfit\.com|dietrix\.fit)' "$f" 2>/dev/null; then
    echo "Disabling $f (backup in $BACKUP_DIR)"
    mv "$f" "$BACKUP_DIR/$(basename "$f")"
    echo "$f" >> "$BACKUP_DIR/moved.list"
  fi
done

[ -f "$AVAILABLE" ] && cp -a "$AVAILABLE" "$BACKUP_DIR/dietrix.conf.previous"
cp "$TMP_CONF" "$AVAILABLE"
ln -sf "$AVAILABLE" "$ENABLED"
rm -f "$TMP_CONF"

if ! nginx -t; then
  echo "nginx -t failed: restoring previous configuration."
  rm -f "$ENABLED"
  [ -f "$BACKUP_DIR/dietrix.conf.previous" ] && cp -a "$BACKUP_DIR/dietrix.conf.previous" "$AVAILABLE"
  while read -r f; do mv "$BACKUP_DIR/$(basename "$f")" "$f"; done < "$BACKUP_DIR/moved.list"
  nginx -t && systemctl reload nginx
  exit 1
fi

systemctl reload nginx
# reload is asynchronous: old workers keep answering briefly, so wait before checking.
sleep 3
echo "nginx reloaded with $AVAILABLE"
echo

# Verify against this machine directly, not through Cloudflare.
fail=0
check() { # description, path, expected status, expected location (optional)
  local out code loc
  out="$(curl -sk -o /dev/null -w '%{http_code} %{redirect_url}' --resolve dietrixfit.com:443:127.0.0.1 "https://dietrixfit.com$2")"
  code="${out%% *}"; loc="${out#* }"
  if [ "$code" = "$3" ] && { [ -z "${4:-}" ] || [ "$loc" = "$4" ]; }; then
    echo "PASS  $1  ($2 -> $code ${loc})"
  else
    echo "FAIL  $1  ($2 -> $code ${loc}; expected $3 ${4:-})"; fail=1
  fi
}
check "home page"            /                 200
check "clean URL serves"     /about            200
check "trailing slash 301"   /about/           301 https://dietrixfit.com/about
check "blog article serves"  /blog/how-to-choose-an-online-nutritionist 200
check "sitemap"              /sitemap.xml      200
check "robots.txt"           /robots.txt       200
check "llms.txt"             /llms.txt         200
check "unknown URL is 404"   /does-not-exist   404
noindex="$(curl -sk -D - -o /dev/null --resolve dietrixfit.com:443:127.0.0.1 https://dietrixfit.com/does-not-exist | grep -i '^x-robots-tag' || true)"
[ -n "$noindex" ] && echo "PASS  404 has $noindex" || { echo "FAIL  404 page has no X-Robots-Tag"; fail=1; }

echo
if [ "$fail" -eq 0 ]; then
  echo "All checks passed. In Cloudflare: SSL/TLS mode must be 'Full (strict)', then Caching -> Purge Everything."
else
  echo "Some checks failed. Previous configs are in $BACKUP_DIR."
  exit 1
fi
