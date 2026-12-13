import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO } from "@/config/business";

export const sumpPumpCostPost: BlogPost = {
  slug: "sump-pump-installation-repair-cost-irvine",
  title: "Sump Pump Installation & Repair Cost in Irvine & Orange County (2026)",
  description:
    "How much does sump pump installation or repair cost in Irvine & Orange County? Compare cast-iron submersible pumps, battery backups, and float switch repairs.",
  category: "Drain & Sewer",
  primaryKeyword: "sump pump installation cost near me",
  secondaryKeywords: [
    "how much does it cost to fix a sump pump",
    "sump pump replacement cost near me",
    "sump pump repair orange county",
    "battery backup sump pump irvine",
  ],
  publishedAt: "2026-12-13T15:15:00Z",
  updatedAt: "2026-12-13T15:15:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against California Plumbing Code & Submersible Pump Standards",
    reviewedAt: "2026-12-13",
  },
  featuredImage: {
    src: "/images/sump-pump-installation.jpg",
    alt: "Cast-iron submersible sump pump and check valve installed in an Irvine drainage basin",
    caption: "A silent check valve and marine-grade battery backup prevent flooding during winter storm power outages.",
    width: 1200,
    height: 675,
  },
  readingTime: 5,
  quickAnswer: {
    heading: "Typical Irvine Sump Pump Costs",
    text: "In Irvine and Orange County, replacing a submersible sump pump in an existing basin typically costs $650 to $1,450 (including a cast-iron pump and silent check valve). Adding a battery backup system runs $1,200 to $2,400+, while a brand-new basin excavation and discharge line ranges from $1,800 to $4,200. Minor float switch or check valve repairs average $225 to $450.",
    highlight: "Test your sump pump before winter rains by pouring 5 gallons of water into the pit and confirming the float triggers cleanly.",
  },
  relatedServiceSlugs: [
    "sump-pump-repair-irvine-ca",
    "french-drain-installation-irvine-ca",
    "storm-drain-cleaning-irvine-ca",
  ],
  relatedArticleSlugs: [
    "french-drain-installation-cost-irvine",
    "why-drains-keep-clogging",
  ],
  references: [
    { title: "Zoeller & Liberty Pump Sizing Guidelines", publisher: "Hydraulic Institute", url: "https://www.pumps.org", accessDate: "December 2026" },
  ],
  seo: {
    title: "Sump Pump Installation & Repair Cost Irvine & OC (2026)",
    description: "2026 sump pump installation, replacement, battery backup, and repair cost guide for Irvine & Orange County.",
    canonical: `${BUSINESS_INFO.domain}/blog/sump-pump-installation-repair-cost-irvine/`,
    ogImage: "/images/sump-pump-installation.jpg",
    keywords: [
      "sump pump installation cost near me",
      "how much does it cost to fix a sump pump",
      "sump pump replacement cost near me",
      "sump pump repair orange county",
    ],
  },
  published: true,
  sections: [
    {
      id: "repair-vs-replace",
      title: "When to Repair vs. Replace a Sump Pump",
      badge: "Storm Readiness",
      paragraphs: [
        "If the pump motor hums but won't start, a tangled or stuck float switch can often be repaired. However, if the pump is 7–10+ years old, trips the GFCI breaker, or has a corroded impeller, full cast-iron replacement is safer before storm season.",
      ],
    },
  ],
  faqs: [
    {
      id: "spc-faq-1",
      question: "How long does a submersible sump pump last?",
      answer: "Quality cast-iron submersible sump pumps typically last 7 to 10 years with annual basin cleaning and float testing.",
    },
  ],
  conclusion: {
    heading: "Keep Basements, Crawlspaces & Courtyards Dry",
    paragraphs: ["Pair your sump pump with a silent check valve and battery backup for peace of mind during storms."],
    keyTakeaway: "Call (949) 539-8503 for sump pump repair, replacement, or battery backup installation in OC.",
  },
};
