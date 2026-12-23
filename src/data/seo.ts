import type { BlogPost, FaqItem, ServiceItem } from "../types/models";
import { certifications, pricingTiers, services as defaultServices } from "./content";
import { absoluteUrl, contactEmail, nutritionistName, siteName, siteUrl, targetMarkets } from "./site";
export { absoluteUrl, contactEmail, nutritionistName, siteName, siteUrl, targetMarkets } from "./site";

export const keywordMap = [
  {
    keyword: "online nutritionist consultation",
    intent: "High intent",
    page: "/booking",
    cluster: "Online consultation",
  },
  {
    keyword: "custom diet plan for weight loss",
    intent: "High intent",
    page: "/services",
    cluster: "Weight loss",
  },
  {
    keyword: "nutritionist online global",
    intent: "High intent",
    page: "/",
    cluster: "Global online nutrition",
  },
  {
    keyword: "online nutritionist Pakistan",
    intent: "Pakistan high intent",
    page: "/",
    cluster: "Pakistan clients",
  },
  {
    keyword: "nutritionist in Pakistan online",
    intent: "Pakistan high intent",
    page: "/booking",
    cluster: "Pakistan clients",
  },
  {
    keyword: "Pakistani diet plan for weight loss",
    intent: "Pakistan long tail",
    page: "/services",
    cluster: "Pakistan weight loss",
  },
  {
    keyword: "custom diet plan Pakistan",
    intent: "Pakistan high intent",
    page: "/services",
    cluster: "Pakistan diet plans",
  },
  {
    keyword: "PCOS diet plan Pakistan",
    intent: "Pakistan problem based",
    page: "/blog/pcos-diet-plan-basics-that-actually-work",
    cluster: "Pakistan women health",
  },
  {
    keyword: "diabetes meal plan Pakistan",
    intent: "Pakistan problem based",
    page: "/blog/diabetes-friendly-plate-method-for-busy-families",
    cluster: "Pakistan metabolic health",
  },
  {
    keyword: "diet plan for PCOS",
    intent: "Problem based",
    page: "/blog/pcos-diet-plan-basics-that-actually-work",
    cluster: "Women health",
  },
  {
    keyword: "how to lose weight fast safely",
    intent: "Problem based",
    page: "/blog/best-high-protein-breakfast-for-fat-loss",
    cluster: "Weight loss",
  },
  {
    keyword: "meal plan for diabetes",
    intent: "Problem based",
    page: "/blog/diabetes-friendly-plate-method-for-busy-families",
    cluster: "Metabolic health",
  },
  {
    keyword: "best diet plan for working women at home",
    intent: "Long tail",
    page: "/blog/simple-weekly-diet-planning-for-busy-professionals",
    cluster: "Meal planning",
  },
  {
    keyword: "affordable online nutritionist worldwide",
    intent: "Long tail",
    page: "/services",
    cluster: "Global online nutrition",
  },
  {
    keyword: "online nutritionist USA",
    intent: "International",
    page: "/",
    cluster: "USA clients",
  },
  {
    keyword: "custom diet plan USA online",
    intent: "International",
    page: "/services",
    cluster: "USA clients",
  },
  {
    keyword: "online nutritionist UK",
    intent: "International",
    page: "/services",
    cluster: "UK clients",
  },
  {
    keyword: "diet plan UK clients",
    intent: "International",
    page: "/services",
    cluster: "UK clients",
  },
  {
    keyword: "online diet plan England",
    intent: "International",
    page: "/services",
    cluster: "England clients",
  },
  {
    keyword: "online nutritionist Canada",
    intent: "International",
    page: "/booking",
    cluster: "Canada clients",
  },
  {
    keyword: "custom diet plan Canada online",
    intent: "International",
    page: "/services",
    cluster: "Canada clients",
  },
  {
    keyword: "online nutritionist Germany",
    intent: "International",
    page: "/contact",
    cluster: "Germany clients",
  },
  {
    keyword: "English speaking nutritionist Germany online",
    intent: "International long tail",
    page: "/booking",
    cluster: "Germany clients",
  },
  {
    keyword: "online nutritionist France",
    intent: "International",
    page: "/contact",
    cluster: "France clients",
  },
  {
    keyword: "English speaking diet plan France online",
    intent: "International long tail",
    page: "/services",
    cluster: "France clients",
  },
  {
    keyword: "online nutritionist KSA",
    intent: "International",
    page: "/booking",
    cluster: "Saudi Arabia clients",
  },
  {
    keyword: "diet plan Saudi Arabia online",
    intent: "International",
    page: "/services",
    cluster: "Saudi Arabia clients",
  },
  {
    keyword: "online nutritionist UAE",
    intent: "International",
    page: "/contact",
    cluster: "UAE clients",
  },
  {
    keyword: "online nutritionist Dubai",
    intent: "International",
    page: "/booking",
    cluster: "Dubai clients",
  },
  {
    keyword: "custom diet plan Dubai",
    intent: "International",
    page: "/services",
    cluster: "Dubai clients",
  },
  {
    keyword: "online nutritionist Australia",
    intent: "International",
    page: "/booking",
    cluster: "Australia clients",
  },
  {
    keyword: "custom diet plan Australia online",
    intent: "International",
    page: "/services",
    cluster: "Australia clients",
  },
];

export const contentClusters = [
  {
    cluster: "Weight loss",
    pillar: "/services",
    supportingArticles: [
      "Safe weight loss diet plan for beginners",
      "High protein breakfast ideas for fat loss",
      "How to stop evening cravings without crash dieting",
      "Calorie deficit mistakes that slow progress",
      "Weight loss meal prep for office workers",
      "Ramadan nutrition plan for fat loss",
      "Best diet plan for working women at home",
      "How to lose weight fast safely with a nutritionist",
    ],
  },
  {
    cluster: "Women health",
    pillar: "/blog/pcos-diet-plan-basics-that-actually-work",
    supportingArticles: [
      "PCOS diet plan basics for hormonal balance",
      "Insulin resistance meal plan for PCOS",
      "Best breakfast for PCOS cravings",
      "Anti-inflammatory foods for women with PCOS",
      "PCOS weight loss without extreme dieting",
      "Cycle tracking and nutrition for hormonal health",
      "Thyroid friendly diet routine for busy women",
      "Gut health and hormones nutrition guide",
    ],
  },
  {
    cluster: "Fitness nutrition",
    pillar: "/services",
    supportingArticles: [
      "Fitness nutrition basics for beginners",
      "Pre-workout meal ideas for fat loss",
      "Post-workout protein meals for women",
      "How much protein do you need daily",
      "Strength training nutrition for weight loss",
      "Simple muscle gain diet plan at home",
      "Hydration and electrolytes for active adults",
      "Healthy snacks for workouts and office days",
    ],
  },
  {
    cluster: "Meal planning",
    pillar: "/blog/simple-weekly-diet-planning-for-busy-professionals",
    supportingArticles: [
      "Simple weekly diet planning framework",
      "Affordable grocery list for healthy eating",
      "Family meal planning for weight loss",
      "Diabetes friendly family dinner ideas",
      "Healthy lunch ideas for remote workers",
      "Meal planning for night shift workers",
      "How to build a balanced plate",
      "Diet plan for people who hate cooking",
    ],
  },
  {
    cluster: "Pakistan nutrition",
    pillar: "/services",
    supportingArticles: [
      "Online nutritionist Pakistan: how remote diet coaching works",
      "Pakistani diet plan for weight loss with roti and rice",
      "PCOS diet plan Pakistan for busy women",
      "Diabetes meal plan Pakistan for family meals",
      "Healthy Pakistani breakfast ideas for fat loss",
      "Affordable custom diet plan Pakistan",
      "Ramadan nutrition plan for Pakistan clients",
      "South Asian portions for biryani, roti, rice, and curry",
    ],
  },
  {
    cluster: "International online nutrition",
    pillar: "/booking",
    supportingArticles: [
      "Online nutritionist USA: remote diet coaching for busy clients",
      "Online nutritionist UK and England: custom meal planning from home",
      "Online nutritionist Canada: weight loss and PCOS diet support",
      "Online nutritionist Germany for English-speaking clients",
      "Online nutritionist France for custom diet plans",
      "Online nutritionist KSA and Saudi Arabia meal planning",
      "Online nutritionist Dubai and UAE weight loss coaching",
      "Online nutritionist Australia for remote diet plans",
    ],
  },
];

export const blogTopicIdeas = [
  "Online nutritionist consultation: how it works worldwide",
  "Custom diet plan for weight loss: what should be included",
  "Best diet plan for working women at home",
  "Affordable online nutritionist worldwide: what to expect",
  "How to lose weight fast safely without crash dieting",
  "High protein breakfast ideas for sustainable fat loss",
  "PCOS diet plan basics for hormonal balance",
  "Insulin resistance diet plan for PCOS",
  "Meal plan for diabetes and family dinners",
  "Diabetes friendly plate method for busy families",
  "Gut health meal rhythm for bloating relief",
  "Best foods for bloating and digestion support",
  "Weekly diet planning for busy professionals",
  "Healthy meal prep for office workers",
  "Ramadan nutrition plan for energy and fat loss",
  "Suhoor meal ideas for fullness and hydration",
  "Iftar plate method for weight control",
  "Fitness nutrition basics for beginners",
  "Pre-workout meal ideas for fat loss",
  "Post-workout protein meals for women",
  "How much protein do women need for fat loss",
  "Thyroid friendly diet plan basics",
  "Nutrition plan for tired working mothers",
  "Weight loss mistakes that increase cravings",
  "Healthy snacks for remote workers",
  "Family meal planning for healthy eating",
  "How to build a balanced plate for weight loss",
  "Diet plan for people who do not cook much",
  "Grocery list for affordable healthy meals",
  "Nutrition habits for better sleep and energy",
  "Online diet plan for UAE clients",
  "Online nutritionist for USA clients",
  "Online diet consultation for UK clients",
  "Online nutrition coaching for Canada clients",
  "Online nutritionist Germany for English-speaking clients",
  "Online diet plan France for international clients",
  "Online nutritionist KSA for weight loss and diabetes support",
  "Online nutritionist Dubai for custom diet plans",
  "Online nutritionist Australia for remote meal planning",
  "Online diet plan England for busy professionals",
  "Online nutritionist Pakistan: how remote diet coaching works",
  "Best online dietitian in Pakistan for weight loss",
  "Pakistani diet plan for weight loss with roti and rice",
  "PCOS diet plan Pakistan for hormonal balance",
  "Diabetes meal plan Pakistan for family routines",
  "Affordable custom diet plan Pakistan",
  "Custom meal plan for Pakistani food routines",
  "Custom diet plan for South Asian families",
  "Healthy roti and rice portions for weight loss",
  "How to manage cravings before periods",
  "PCOS breakfast ideas for stable energy",
  "Anti-inflammatory foods for hormonal health",
  "Meal timing for diabetes and weight loss",
  "Walking after meals and glucose control",
  "Fiber progression plan for gut health",
  "Hydration strategy for bloating relief",
  "How to track nutrition progress without obsession",
  "Best diet plan for desk-job weight gain",
  "Nutrition accountability: why weekly check-ins work",
  "How to choose an online nutritionist",
  "What to ask before booking a diet consultation",
  "Personalized diet plan vs generic meal plan",
  "How online nutrition coaching supports long-term habits",
  "Diet plan for travel weeks and social events",
  "Healthy breakfast for low morning appetite",
  "Protein smoothie guide for weight loss",
  "Nutrition plan for women starting strength training",
];

export const globalSeoFaqs: FaqItem[] = [
  {
    id: "seo-faq-1",
    question: "How does online nutrition consultation work?",
    answer:
      "Online nutrition consultation starts with your health goals, food routine, medical context, lifestyle, and preferences. A nutritionist then builds a personalized plan and adjusts it through check-ins.",
  },
  {
    id: "seo-faq-2",
    question: "What is the best diet for weight loss?",
    answer:
      "The best diet for weight loss is a sustainable plan that creates a moderate calorie deficit, keeps protein and fiber high, controls cravings, and matches your normal meals and schedule.",
  },
  {
    id: "seo-faq-3",
    question: "Can I get a custom diet plan for PCOS online?",
    answer:
      "Yes. A custom PCOS diet plan can be delivered online using insulin-aware meal structure, protein and fiber targets, symptom tracking, and lifestyle adjustments.",
  },
  {
    id: "seo-faq-4",
    question: "Do online diet plans work for diabetes?",
    answer:
      "Online diet plans can support diabetes when meals are built around controlled carbohydrates, protein, fiber, meal timing, glucose trends, and medical guidance where needed.",
  },
  {
    id: "seo-faq-5",
    question: "Is Dietrix Fit available internationally?",
    answer:
      "Yes. Dietrix Fit is remote-first and supports clients worldwide through online consultations, personalized diet plans, progress reviews, and digital communication.",
  },
  {
    id: "seo-faq-6",
    question: "What should I expect from a personalized diet plan?",
    answer:
      "A personalized diet plan should include meal structure, portion guidance, food swaps, grocery direction, lifestyle targets, progress tracking, and adjustments based on your results.",
  },
  {
    id: "seo-faq-7",
    question: "Can clients in Pakistan book Dietrix Fit online?",
    answer:
      "Yes. Clients in Pakistan can book Dietrix Fit online for weight loss, PCOS, diabetes, gut health, fitness nutrition, and custom diet plans built around Pakistani meals and routines.",
  },
  {
    id: "seo-faq-8",
    question: "Can a Pakistani diet plan include roti, rice, curry, and biryani?",
    answer:
      "Yes. A Pakistani diet plan can include roti, rice, curry, biryani, lentils, yogurt, and family meals when portions, protein, fiber, meal timing, and weekly consistency are planned carefully.",
  },
  {
    id: "seo-faq-9",
    question: "Can clients in the UK, England, USA, Canada, Australia, Germany, or France book Dietrix Fit?",
    answer:
      "Yes. Dietrix Fit supports international clients in the UK, England, USA, Canada, Australia, Germany, and France through online consultations, custom diet plans, and remote progress reviews.",
  },
  {
    id: "seo-faq-10",
    question: "Can clients in KSA, Saudi Arabia, Dubai, or the UAE book an online diet plan?",
    answer:
      "Yes. Clients in KSA, Saudi Arabia, Dubai, and the UAE can book online nutrition consultations for weight loss, PCOS, diabetes, family meal planning, and custom diet support.",
  },
];

export function buildOrganizationSchema(services: ServiceItem[] = defaultServices) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    url: siteUrl,
    logo: absoluteUrl("/brand/dietrix-fit-organization-logo-512.png"),
    image: absoluteUrl("/brand/dietrix-fit-organization-logo-512.png"),
    email: contactEmail,
    alternateName: "Dietrix",
    priceRange: priceRangeFromTiers(),
    description:
      "Evidence-based online nutrition coaching for weight loss, PCOS, diabetes, gut health, and performance, serving clients globally.",
    founder: {
      "@type": "Person",
      "@id": `${siteUrl}/#rimsha-naseer`,
      name: nutritionistName,
      jobTitle: "Certified Clinical Nutritionist",
      url: absoluteUrl("/about"),
    },
    // No physical premises to declare: Dietrix Fit is a 100% remote
    // consultation practice, so address/telephone are intentionally omitted
    // rather than filled with placeholder values search engines would treat
    // as false NAP data.
    // schema.org MedicalSpecialty enumeration value (free-text values such as
    // "Weight Loss" are not part of the vocabulary and get ignored).
    medicalSpecialty: "DietNutrition",
    knowsLanguage: ["en", "ur"],
    areaServed: ["Worldwide", ...targetMarkets.map((market) => market.country)],
    availableService: services.map((service) => ({
      "@type": "Service",
      name: service.title,
      description: service.summary,
      offers: {
        "@type": "Offer",
        price: service.priceFrom.replace("$", ""),
        priceCurrency: "USD",
      },
    })),
    sameAs: [],
  };
}

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#rimsha-naseer`,
    name: nutritionistName,
    // Unprefixed name helps engines match "Rimsha Naseer" searches and
    // mentions to the same entity as the "Dn." display name.
    alternateName: "Rimsha Naseer",
    jobTitle: "Certified Clinical Nutritionist",
    description:
      "Certified clinical nutritionist and founder of Dietrix Fit, providing online diet plans for weight loss, PCOS, diabetes, thyroid, heart and gut health.",
    image: absoluteUrl("/brand/dietrix-fit-organization-logo-512.png"),
    email: contactEmail,
    worksFor: {
      "@id": `${siteUrl}/#organization`,
    },
    url: absoluteUrl("/about"),
    knowsAbout: [
      "Weight loss nutrition",
      "PCOS diet plans",
      "Diabetes meal planning",
      "Fitness nutrition",
      "Gut health nutrition",
      "Online nutrition consultation",
      "Pakistani diet plans",
      "South Asian nutrition",
      "International online nutrition coaching",
      "Remote diet plans for USA, UK, Canada, Europe, Middle East, and Australia",
    ],
    hasCredential: certifications.map((credential) => ({
      "@type": "EducationalOccupationalCredential",
      name: credential,
    })),
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    url: siteUrl,
    inLanguage: "en",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    // No SearchAction: the blog has no ?q= search, so declaring one would
    // point engines at a URL that ignores the query.
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleWordCount(post: BlogPost) {
  return post.sections.reduce(
    (total, section) =>
      total +
      [section.heading, section.subheading ?? "", ...section.paragraphs]
        .join(" ")
        .split(/\s+/)
        .filter(Boolean).length,
    0,
  );
}

export function buildArticleSchema(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: post.title,
    description: post.seoDescription,
    abstract: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    inLanguage: "en",
    articleSection: post.category,
    keywords: post.sections.map((section) => section.heading).join(", "),
    wordCount: articleWordCount(post),
    // Derived from the real word count (~200 wpm) so the two signals agree.
    timeRequired: `PT${Math.max(1, Math.round(articleWordCount(post) / 200))}M`,
    image: {
      "@type": "ImageObject",
      url: post.heroImage,
      width: 1200,
    },
    isPartOf: {
      "@type": "Blog",
      "@id": `${siteUrl}/blog#blog`,
      name: `${siteName} Nutrition Blog`,
      url: absoluteUrl("/blog"),
    },
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#rimsha-naseer`,
      name: nutritionistName,
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/brand/dietrix-fit-organization-logo-512.png"),
      },
    },
  };
}

function priceRangeFromTiers() {
  const prices = pricingTiers
    .map((tier) => Number(tier.price.replace(/[^0-9.]/g, "")))
    .filter((value) => Number.isFinite(value) && value > 0);

  if (!prices.length) return "$$";
  return `$${Math.min(...prices)}-$${Math.max(...prices)}`;
}
