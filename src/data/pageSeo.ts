export type PageSeoKey =
  | "home"
  | "about"
  | "services"
  | "booking"
  | "blog"
  | "testimonials"
  | "contact"
  | "notFound";

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  type?: "website" | "article" | "profile";
  robots?: string;
};

export const pageSeo: Record<PageSeoKey, PageSeo> = {
  home: {
    title: "Online Nutritionist & Dietitian for Weight Loss, PCOS & Diabetes | Dietrix Fit",
    description:
      "1-on-1 online diet plans from certified clinical nutritionist Dn. Rimsha Naseer. 1,800+ clients coached in 14+ countries. Plans from $99 (one-time).",
    path: "/",
    keywords: [
      "online dietitian Pakistan",
      "online nutritionist consultation",
      "online nutritionist Pakistan",
      "online nutritionist USA",
      "online nutritionist UK",
      "online nutritionist Canada",
      "online nutritionist Germany",
      "online nutritionist France",
      "online nutritionist KSA",
      "online nutritionist Dubai",
      "online nutritionist Australia",
      "nutritionist in Pakistan online",
      "custom diet plan",
      "nutritionist online global",
      "personalized diet plan",
      "best online nutritionist",
      "best nutritionist for weight loss",
      "best nutritionist for PCOS",
      "best nutritionist for diabetes",
      "best nutritionist for gut health",
      "best nutritionist for meal planning",
      "best nutritionist in the World",
    ],
  },
  about: {
    title: "About Dn. Rimsha Naseer, Clinical Nutritionist | Dietrix Fit",
    description:
      "Meet Dn. Rimsha Naseer: M.Sc. Clinical Nutrition, Certified Diabetes Educator and PCOS specialist with 9+ years coaching clients in 14+ countries online.",
    path: "/about",
    keywords: [
      "Rimsha Naseer nutritionist",
      "certified clinical nutritionist",
      "online nutrition expert",
    ],
    type: "profile",
  },
  services: {
    title: "Diet Plans for Weight Loss, PCOS & Diabetes | Dietrix Fit",
    description:
      "Compare online diet plans and pricing for weight loss, PCOS, diabetes and gut health, each built around your food, schedule and medical needs.",
    path: "/services",
    keywords: [
      "custom diet plan for weight loss",
      "diet plan Pakistan",
      "custom diet plan USA",
      "diet plan UK clients",
      "online diet plan England",
      "custom diet plan Canada",
      "online diet plan Germany",
      "online diet plan France",
      "diet plan Saudi Arabia",
      "custom diet plan Dubai",
      "custom diet plan Australia",
      "Pakistani diet plan for weight loss",
      "diet plan for PCOS",
      "meal plan for diabetes",
      "online nutrition services",
    ],
  },
  booking: {
    title: "Book an Online Dietitian Consultation | Dietrix Fit",
    description:
      "Book a 1-on-1 online nutrition consultation with Dn. Rimsha Naseer. Share your goals, choose a plan and get a personalized diet plan from anywhere.",
    path: "/booking",
    keywords: [
      "book nutrition consultation online",
      "book nutritionist Pakistan online",
      "book online nutritionist USA",
      "book online nutritionist UK",
      "book online nutritionist Canada",
      "book online nutritionist Dubai",
      "book online nutritionist Australia",
      "online dietitian appointment",
      "nutritionist consultation worldwide",
    ],
  },
  blog: {
    title: "Nutrition Blog: Diet Plans, PCOS & Weight Loss | Dietrix Fit",
    description:
      "Evidence-based nutrition guides by Dn. Rimsha Naseer on weight loss, PCOS, diabetes, thyroid, heart health, gut health and practical meal planning.",
    path: "/blog",
    keywords: [
      "nutrition blog",
      "Pakistan nutrition blog",
      "global nutrition blog",
      "online nutritionist USA blog",
      "online nutritionist UK blog",
      "Pakistani diet plan",
      "weight loss diet plan",
      "PCOS diet plan",
      "fitness nutrition tips",
    ],
  },
  testimonials: {
    title: "Client Reviews & Diet Plan Results | Dietrix Fit",
    description:
      "See Dietrix Fit reviews, transformation stories, and client results from online weight loss, PCOS, diabetes, and meal planning coaching worldwide.",
    path: "/testimonials",
    keywords: [
      "online nutritionist reviews",
      "nutrition coaching testimonials",
      "diet plan results",
    ],
  },
  contact: {
    title: "Contact Dietrix Fit | Online Nutritionist Support",
    description:
      "Contact Dietrix Fit by email or WhatsApp for help choosing an online diet plan, booking a consultation or following up on your nutrition program.",
    path: "/contact",
    keywords: [
      "contact online nutritionist",
      "contact nutritionist Pakistan",
      "contact online nutritionist USA",
      "contact online nutritionist UK",
      "contact nutritionist Dubai",
      "contact nutritionist Australia",
      "nutritionist WhatsApp consultation",
      "global diet plan support",
    ],
  },
  notFound: {
    title: "Page Not Found | Dietrix Fit",
    description:
      "The page could not be found. Explore Dietrix Fit services, blog guides, testimonials, or book an online nutrition consultation today worldwide now.",
    path: "/404",
    keywords: ["Dietrix Fit"],
    robots: "noindex, follow",
  },
};
