import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { transformWithOxc } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = resolve(root, "public");
const contentFile = resolve(root, "src/data/content.ts");
const siteUrl = "https://dietrixfit.com";
const targetMarkets = [
  "Pakistan",
  "United Kingdom",
  "England",
  "United States",
  "Canada",
  "Germany",
  "France",
  "Saudi Arabia / KSA",
  "Dubai / UAE",
  "Australia",
  "World",
];
const today = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Karachi",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

// Load the real content module so titles, excerpts, FAQs and dates here stay
// in lockstep with what the pages render (instead of regex-scraping the
// source). content.ts has only type-only imports, so a plain TS -> JS
// transform via Vite's bundled Oxc transformer is enough, and it works on any Node
// version the build image ships (no reliance on native type stripping).
async function loadContentModule() {
  const source = readFileSync(contentFile, "utf8");
  const { code } = await transformWithOxc(source, contentFile, {
    lang: "ts",
  });
  const tempDir = mkdtempSync(join(tmpdir(), "dietrix-seo-"));
  const tempFile = join(tempDir, "content.mjs");
  writeFileSync(tempFile, code);
  try {
    return await import(pathToFileURL(tempFile).href);
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

const { blogPosts, faqs, nutritionistProfile, certifications, pricingTiers, services } =
  await loadContentModule();

// lastmod must track real content changes, not the build date — a sitemap
// that reports "today" for every URL on every build teaches Google to
// distrust the signal. Static pages fall back to their last git commit date.
function lastCommitDate(relativePath) {
  try {
    const date = execFileSync(
      "git",
      ["log", "-1", "--format=%ad", "--date=format:%Y-%m-%d", "--", relativePath],
      { cwd: root, encoding: "utf8" },
    ).trim();
    return date || today;
  } catch {
    return today;
  }
}

const staticRoutes = [
  { path: "/", priority: "1.0", changefreq: "weekly", lastmod: lastCommitDate("src/views/HomeView.vue") },
  { path: "/services", priority: "0.95", changefreq: "weekly", lastmod: lastCommitDate("src/views/ServicesView.vue") },
  { path: "/booking", priority: "0.9", changefreq: "weekly", lastmod: lastCommitDate("src/views/BookingView.vue") },
  { path: "/blog", priority: "0.9", changefreq: "weekly", lastmod: lastCommitDate("src/views/BlogView.vue") },
  { path: "/about", priority: "0.82", changefreq: "monthly", lastmod: lastCommitDate("src/views/AboutView.vue") },
  { path: "/testimonials", priority: "0.82", changefreq: "monthly", lastmod: lastCommitDate("src/views/TestimonialsView.vue") },
  { path: "/contact", priority: "0.8", changefreq: "monthly", lastmod: lastCommitDate("src/views/ContactView.vue") },
];

const blogRoutes = blogPosts.map((post) => ({
  path: `/blog/${post.slug}`,
  priority: "0.78",
  changefreq: "monthly",
  lastmod: post.updatedAt ?? post.publishedAt ?? today,
  image: { loc: post.heroImage, title: post.title },
}));

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function absolute(path) {
  return new URL(path, siteUrl).toString();
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...staticRoutes, ...blogRoutes]
  .map(
    (route) => `  <url>
    <loc>${absolute(route.path)}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>${
      route.image
        ? `
    <image:image>
      <image:loc>${xmlEscape(route.image.loc)}</image:loc>
    </image:image>`
        : ""
    }
  </url>`,
  )
  .join("\n")}
</urlset>
`;

// The sitemap moved to /sitemap_index.xml for a period to shed a
// failed-fetch history in Search Console tied to /sitemap.xml on the old
// dietrix.fit domain. Migrating to dietrixfit.com is itself a clean slate
// for that history, so the sitemap is restored to the conventional path.
const sitemapPath = "/sitemap.xml";

const robots = `User-agent: *
Allow: /

Sitemap: ${absolute(sitemapPath)}
`;

const byCategory = blogPosts.reduce((groups, post) => {
  (groups[post.category] ??= []).push(post);
  return groups;
}, {});

const lowestPrice = Math.min(
  ...pricingTiers.map((tier) => Number(tier.price.replace(/[^0-9.]/g, ""))),
);

// llms.txt (https://llmstxt.org): a short, link-rich map for AI assistants and
// answer engines. Titles + one-line summaries let a model pick the right page
// to cite without crawling the whole site.
const llms = `# Dietrix Fit

> Dietrix Fit is a 100% online nutrition practice led by ${nutritionistProfile.name}, ${nutritionistProfile.role} (${certifications.join(", ")}; ${nutritionistProfile.experience} experience). It provides personalized diet plans and 1-on-1 online nutrition consultations for weight loss, PCOS, diabetes, thyroid, heart health, gut health and sports nutrition, for clients in Pakistan and worldwide.

Key facts:
- Website: ${siteUrl}
- Format: remote-only consultations, personalized meal plans and weekly check-ins; no physical clinic.
- Founder and lead nutritionist: ${nutritionistProfile.name} (${absolute("/about")})
- Plans start at $${lowestPrice} (one-time Starter Reset); see ${absolute("/services")} for current pricing.
- Serves: ${targetMarkets.join(", ")}.
- Food context: plans can include South Asian staples such as roti, rice, curry and lentils with planned portions.

## Services

${services.map((service) => `- [${service.title}](${absolute("/services")}): ${service.summary}`).join("\n")}

## Main pages

- [Home](${absolute("/")}): overview of online diet plans and how coaching works
- [Services and pricing](${absolute("/services")}): plan comparison and prices
- [Book a consultation](${absolute("/booking")}): start a 1-on-1 online consultation
- [About ${nutritionistProfile.name}](${absolute("/about")}): credentials, experience and approach
- [Client results](${absolute("/testimonials")}): testimonials and transformation stories
- [Contact](${absolute("/contact")}): email and WhatsApp contact
- [Nutrition blog](${absolute("/blog")}): all guides

${Object.entries(byCategory)
  .map(
    ([category, posts]) => `## Guides: ${category}

${posts
  .map((post) => `- [${post.title}](${absolute(`/blog/${post.slug}`)}): ${post.excerpt}`)
  .join("\n")}`,
  )
  .join("\n\n")}

## Optional

- [Full text of every guide](${absolute("/llms-full.txt")}): article bodies and FAQs in plain text
- [Sitemap](${absolute("/sitemap.xml")})
`;

// llms-full.txt: the complete article text and FAQ answers as plain
// Markdown, so answer engines can quote accurate passages without executing
// the site's JavaScript.
const llmsFull = `# Dietrix Fit: full nutrition guides

Source: ${siteUrl}. Author of all guides: ${nutritionistProfile.name}, ${nutritionistProfile.role}.
These guides are general nutrition education, not medical advice.

## Frequently asked questions about Dietrix Fit

${faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n")}

${blogPosts
  .map(
    (post) => `---

# ${post.title}

URL: ${absolute(`/blog/${post.slug}`)}
Category: ${post.category}
Published: ${post.publishedAt}${post.updatedAt ? `\nUpdated: ${post.updatedAt}` : ""}
Author: ${nutritionistProfile.name}

${post.excerpt}

${post.sections
  .map(
    (section) =>
      `## ${section.heading}\n\n${section.subheading ? `${section.subheading}\n\n` : ""}${section.paragraphs.join("\n\n")}`,
  )
  .join("\n\n")}

## FAQ

${post.articleFaqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n")}
`,
  )
  .join("\n")}`;

// Amplify Hosting has no file-based routing config: these rules are pasted
// into Hosting -> Rewrites and redirects -> Manage redirects. Generating them
// from the same route list as the sitemap means a new article can never ship
// without its rewrite (which would otherwise 404 on the catch-all).
const routedPaths = [...staticRoutes, ...blogRoutes]
  .map((route) => route.path)
  .filter((path) => path !== "/");
const amplifyRules = [
  ...routedPaths.map((path) => ({ source: `${path}/`, target: path, status: "301" })),
  ...routedPaths.map((path) => ({ source: path, target: `${path}/index.html`, status: "200" })),
  { source: "/<*>", target: "/404/index.html", status: "404" },
];

mkdirSync(publicDir, { recursive: true });
writeFileSync(resolve(publicDir, sitemapPath.slice(1)), sitemap);
writeFileSync(resolve(publicDir, "robots.txt"), robots);
writeFileSync(resolve(publicDir, "llms.txt"), llms);
writeFileSync(resolve(publicDir, "llms-full.txt"), llmsFull);
writeFileSync(
  resolve(root, "docs/aws-amplify-rewrites-and-redirects.json"),
  `[\n${amplifyRules.map((rule) => `  ${JSON.stringify(rule).replace(/,/g, ", ").replace(/:/g, ": ")}`).join(",\n")}\n]\n`,
);

console.log(
  `Generated ${blogRoutes.length + staticRoutes.length} sitemap URLs.`,
);
