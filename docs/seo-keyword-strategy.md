# Dietrix Fit: keyword map and SEO/AEO/GEO audit notes (December 2026)

These keywords were chosen by search intent and how results pages typically look. They are
not based on measured search volume. Check them against Google Search Console
queries once the `dietrixfit.com` property has 4–6 weeks of data.

## One primary intent per page (avoids cannibalization)

Before this change, Home, Services, Booking and Contact all targeted the same
"online nutritionist + country list" phrases, so they competed with each
other. Each page now owns one intent.

| Page | Primary keyword | Supporting terms |
|---|---|---|
| `/` | online dietitian / nutritionist Pakistan | online nutritionist UK, USA; personalized diet plan |
| `/services` | diet plans for weight loss, PCOS, diabetes | custom diet plan, online diet plan pricing |
| `/booking` | book online dietitian consultation | online nutrition consultation |
| `/about` | Rimsha Naseer nutritionist | clinical nutritionist, diabetes educator |
| `/blog` | nutrition blog | PCOS, weight loss, diet plan guides |
| `/testimonials` | Dietrix Fit reviews | diet plan results |
| `/contact` | contact Dietrix Fit | WhatsApp nutritionist |

**Why "dietitian":** in Pakistan, people search "dietitian" (for example "online
dietitian", "best dietitian in Lahore") about as often as "nutritionist" or
more. The site used to say only "nutritionist". The "Dn." prefix supports
using both words.

## Blog article targets

| Article | Head term in the title |
|---|---|
| high-protein breakfast | high protein breakfast for weight loss |
| PCOS basics | PCOS diet plan |
| weekly planning | weekly meal plan for busy professionals |
| diabetes plate | diabetes plate method |
| gut health | diet for bloating |
| Ramadan | Ramadan diet plan |
| heart health | diet plan for cholesterol / blood pressure |
| thyroid | hypothyroidism diet plan |
| sports nutrition | nutrition for strength training |
| plant-based | plant-based weight loss meal plan |

## Content gaps, in priority order

1. **Article depth (partly done, December 2026).** Every article now has
   9–10 sections, 5 FAQs, a sample day or week, South Asian food examples,
   common mistakes, when to see a doctor, and a related-article link. That is
   about 840–1,060 words of unique copy per article, up from 250–300.
   Competitive health queries are often won by pages of 1,200–2,000 words,
   so the PCOS, diabetes and weight-loss articles are the best ones to grow
   next. The nutritionist should review all medical wording.
2. **Pakistan-specific articles** (these topics are already in
   `contentClusters` but no articles exist yet): Pakistani diet plan for
   weight loss with roti and rice, PCOS diet plan Pakistan, diabetes diet
   chart in Urdu/English, desi breakfast for weight loss.
3. **Comparison and decision queries:** dietitian vs nutritionist, online
   vs in-clinic dietitian, how to choose an online dietitian.

## Off-site entity signals (owner action needed)

- `Organization.sameAs` is empty. Add the real Instagram, Facebook, LinkedIn
  and YouTube URLs in `src/data/seo.ts` once the accounts exist. AI engines
  cross-check these to confirm the brand is a real entity.
- `twitter:site` is set to `@dietrixfit` in `index.html`. Remove it if that
  handle is not owned.
- Pricing copy is inconsistent. The FAQ says "Plans start from $119", but
  the cheapest tier is $99. Structured data now uses $99–$359, taken from
  `pricingTiers`.
