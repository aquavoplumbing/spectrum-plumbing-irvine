import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO } from "@/config/business";

export const hydroJettingCostGuidePost: BlogPost = {
  slug: "hydro-jetting-cost-guide-irvine",
  title: "Hydro Jetting Cost in Irvine & Orange County: What It Is & When It's Worth It",
  description:
    "How much does hydro jetting cost in Irvine? Learn what hydro jetting is, typical residential vs. commercial pricing, and when 4,000 PSI scouring beats snaking.",
  category: "Drain & Sewer",
  primaryKeyword: "hydro jetting cost",
  secondaryKeywords: [
    "what is hydro jetting",
    "how much does hydro jetting cost",
    "hydro jet drain cleaning cost",
    "hydro jetting cost near me",
  ],
  publishedAt: "2026-12-13T12:45:00Z",
  updatedAt: "2026-12-13T12:45:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against Uniform Plumbing Code & NASSCO Jetting Safety Guidelines",
    reviewedAt: "2026-12-13",
  },
  featuredImage: {
    src: "/images/hydro-jetting-equipment.jpg",
    alt: "Commercial 4,000 PSI hydro jetting trailer and hose reel in Irvine, CA",
    caption: "Hydro jetting uses 3,500–4,000 PSI rotary water jets to scour grease, soap scale, and tree roots clean.",
    width: 1200,
    height: 675,
  },
  readingTime: 6,
  quickAnswer: {
    heading: "Typical Hydro Jetting Cost in Irvine",
    text: "Residential hydro jetting in Irvine and Orange County typically costs $350 to $850, depending on cleanout access, line length, and whether an HD sewer camera inspection is bundled. Commercial restaurant grease lines or severely root-bound mainlines generally range from $600 to $1,500+.",
    highlight: "Unlike mechanical snaking—which only pokes a temporary hole through grease—hydro jetting restores the full interior pipe diameter.",
  },
  relatedServiceSlugs: [
    "hydro-jetting-irvine-ca",
    "drain-cleaning-irvine-ca",
    "sewer-camera-inspection-irvine-ca",
  ],
  relatedArticleSlugs: [
    "hydro-jetting-vs-snaking-sewer-cleaning",
    "why-drains-keep-clogging",
    "tree-roots-sewer-line-signs-solutions",
  ],
  references: [
    { title: "IRWD Fats, Oils & Grease (FOG) Prevention", publisher: "Irvine Ranch Water District", url: "https://www.irwd.com", accessDate: "December 2026" },
  ],
  seo: {
    title: "Hydro Jetting Cost Irvine & OC | What Is Hydro Jetting?",
    description: "2026 hydro jetting cost guide for Irvine & Orange County. Learn what hydro jetting is, residential vs. commercial pricing, and pipe safety.",
    canonical: `${BUSINESS_INFO.domain}/blog/hydro-jetting-cost-guide-irvine/`,
    ogImage: "/images/hydro-jetting-equipment.jpg",
    keywords: [
      "hydro jetting cost",
      "what is hydro jetting",
      "how much does hydro jetting cost",
      "hydro jet drain cleaning cost",
      "hydro jetting cost near me",
    ],
  },
  published: true,
  sections: [
    {
      id: "what-is-hydro-jetting",
      title: "What Is Hydro Jetting & When Is It Safe?",
      badge: "High-Pressure Scouring",
      paragraphs: [
        "Hydro jetting feeds a specialized high-pressure hose with a multi-directional rotary nozzle into your cleanout. Forward jets break through solid blockages while rear-angled jets propel the hose and scour 360 degrees of grease, calcified soap curd, and fine roots off the pipe wall.",
        "Before jetting older clay or cast-iron lines in Woodbridge or University Park, technicians should perform a quick camera check to confirm the pipe isn't collapsed.",
      ],
    },
  ],
  faqs: [
    {
      id: "hjc-faq-1",
      question: "Is hydro jetting worth the extra cost over snaking?",
      answer: "Yes for recurring kitchen grease clogs, commercial lines, and root maintenance—because it removes buildup completely rather than leaving residue that re-clogs in weeks.",
    },
  ],
  conclusion: {
    heading: "Clear Stubborn Drains Permanently",
    paragraphs: ["Pair hydro jetting with an HD camera inspection for long-lasting drain performance."],
    keyTakeaway: "Call (949) 539-8503 for upfront hydro jetting pricing in Irvine and Orange County.",
  },
};
