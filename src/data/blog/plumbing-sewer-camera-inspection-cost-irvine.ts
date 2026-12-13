import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO } from "@/config/business";

export const plumbingInspectionCostPost: BlogPost = {
  slug: "plumbing-sewer-camera-inspection-cost-irvine",
  title: "Plumbing & Sewer Camera Inspection Cost in Irvine & Orange County (2026)",
  description:
    "How much is a plumbing inspection or sewer camera inspection in Irvine? Compare whole-home audit vs. HD sewer scope pricing and pre-escrow tips.",
  category: "Drain & Sewer",
  primaryKeyword: "plumbing inspection cost",
  secondaryKeywords: [
    "sewer line camera inspection cost",
    "sewer camera inspection cost",
    "how much is a plumbing inspection",
    "plumbing camera inspection cost",
  ],
  publishedAt: "2026-12-13T14:15:00Z",
  updatedAt: "2026-12-13T14:15:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against NASSCO PACP & California Real Estate Inspection Benchmarks",
    reviewedAt: "2026-12-13",
  },
  featuredImage: {
    src: "/images/sewer-camera-scope.jpg",
    alt: "HD fiber-optic sewer camera inspection monitor showing pipe interior in Irvine",
    caption: "Recorded HD sewer camera scopes protect Orange County homebuyers from $10,000+ hidden lateral repairs.",
    width: 1200,
    height: 675,
  },
  readingTime: 5,
  quickAnswer: {
    heading: "Typical Irvine Inspection Costs",
    text: "In Irvine and Orange County, a standalone HD sewer camera inspection typically costs $225 to $450 (or $125–$250 when bundled with drain clearing). A whole-home licensed plumbing inspection (pressure, PRV, water heater, shutoffs, and fixtures) averages $175 to $350, or $350 to $600 when combined with a full sewer camera scope.",
    highlight: "If there is no exterior cleanout, pulling a toilet or scoping from a roof vent adds $100–$200.",
  },
  relatedServiceSlugs: [
    "sewer-camera-inspection-irvine-ca",
    "plumbing-inspection-irvine-ca",
    "sewer-line-repair-irvine-ca",
  ],
  relatedArticleSlugs: [
    "sewer-camera-inspection-buying-home-irvine",
    "tree-roots-sewer-line-signs-solutions",
  ],
  references: [
    { title: "NASSCO Pipeline Assessment Standards", publisher: "NASSCO", url: "https://www.nassco.org", accessDate: "December 2026" },
  ],
  seo: {
    title: "Plumbing & Sewer Camera Inspection Cost Irvine (2026)",
    description: "2026 cost guide for whole-home plumbing inspections and HD sewer camera scoping in Irvine & Orange County.",
    canonical: `${BUSINESS_INFO.domain}/blog/plumbing-sewer-camera-inspection-cost-irvine/`,
    ogImage: "/images/sewer-camera-scope.jpg",
    keywords: [
      "plumbing inspection cost",
      "sewer line camera inspection cost",
      "sewer camera inspection cost",
      "how much is a plumbing inspection",
      "plumbing camera inspection cost",
    ],
  },
  published: true,
  sections: [
    {
      id: "what-you-get",
      title: "What Should Be Included in a Sewer Camera Inspection",
      badge: "Buyer Checklist",
      paragraphs: [
        "Ensure your inspection includes a full run from the house cleanout to the IRWD street lateral tap, an on-screen distance counter, 512 Hz sonde surface locating if any defects appear, and a downloadable video file for escrow.",
      ],
    },
  ],
  faqs: [
    {
      id: "pic-faq-1",
      question: "Is a sewer camera inspection worth it on a newer Irvine home?",
      answer: "Even in newer tracts, pre-escrow scopes occasionally uncover construction debris, stucco grout in lines, or settlement bellies before closing.",
    },
  ],
  conclusion: {
    heading: "Book a Pre-Escrow or Diagnostic Inspection",
    paragraphs: ["Get clear video and pressure data before making repair or purchase decisions."],
    keyTakeaway: "Call (949) 539-8503 to schedule a plumbing or sewer camera inspection in Irvine and Orange County.",
  },
};
