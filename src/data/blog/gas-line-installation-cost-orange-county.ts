import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO } from "@/config/business";

export const gasLineInstallationCostPost: BlogPost = {
  slug: "gas-line-installation-cost-orange-county",
  title: "Gas Line Installation Cost in Irvine & Orange County (2026 Guide)",
  description:
    "How much does natural gas line installation cost in Orange County? Compare per-foot pricing for BBQ islands, fire pits, tankless water heaters, and seismic shutoff valves.",
  category: "Gas & Safety",
  primaryKeyword: "gas line installation cost",
  secondaryKeywords: [
    "natural gas line installation cost",
    "residential gas line installation cost per foot",
    "gas line repair orange county",
    "outdoor gas line cost irvine",
  ],
  publishedAt: "2026-12-13T14:45:00Z",
  updatedAt: "2026-12-13T14:45:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against California Plumbing Code Chapter 12 (Fuel Gas Piping)",
    reviewedAt: "2026-12-13",
  },
  featuredImage: {
    src: "/images/outdoor-gas-line-bbq.jpg",
    alt: "Code-compliant outdoor natural gas line piping for an Irvine BBQ island and fire pit",
    caption: "Underground poly gas piping, tracer wire, risers, and city pressure tests are required for outdoor gas runs.",
    width: 1200,
    height: 675,
  },
  readingTime: 6,
  quickAnswer: {
    heading: "Typical Orange County Gas Line Costs",
    text: "In Irvine and Orange County, indoor branch gas line extensions (for a range, dryer, or tankless upgrade) typically cost $450 to $1,500. Underground outdoor gas line installations for BBQ islands, fire pits, or pool heaters average $1,200 to $3,800+ ($25–$65+ per linear foot depending on trenching, concrete saw-cutting, and city permit/manometer testing).",
    highlight: "All new gas lines in California require a city permit, 10–15 PSI manometer pressure test, and licensed C-36 installation.",
  },
  relatedServiceSlugs: [
    "gas-line-services-irvine-ca",
    "tankless-water-heaters-irvine-ca",
    "emergency-plumbing-irvine-ca",
  ],
  relatedArticleSlugs: [
    "outdoor-gas-line-installation-bbq-fire-pit-irvine",
    "earthquake-gas-shut-off-valves-irvine",
  ],
  references: [
    { title: "California Plumbing Code Chapter 12", publisher: "IAPMO", url: "https://www.iapmo.org", accessDate: "December 2026" },
  ],
  seo: {
    title: "Gas Line Installation Cost Orange County (2026 Guide)",
    description: "2026 natural gas line installation cost per foot in Irvine & Orange County for BBQs, fire pits, stoves, and tankless water heaters.",
    canonical: `${BUSINESS_INFO.domain}/blog/gas-line-installation-cost-orange-county/`,
    ogImage: "/images/outdoor-gas-line-bbq.jpg",
    keywords: [
      "gas line installation cost",
      "natural gas line installation cost",
      "residential gas line installation cost per foot",
      "gas line installation orange county",
    ],
  },
  published: true,
  sections: [
    {
      id: "btu-sizing",
      title: "Why BTU Load & Pipe Sizing Determine Gas Line Cost",
      badge: "Code Requirements",
      paragraphs: [
        "Adding a 199,000 BTU tankless water heater or a 100,000 BTU fire pit often requires upsizing the trunk line from the SoCalGas meter—not just tapping a nearby 1/2-inch branch. Proper BTU load calculations prevent appliance flameouts.",
      ],
    },
  ],
  faqs: [
    {
      id: "glc-faq-1",
      question: "Do I need a permit to run a gas line in Irvine?",
      answer: "Yes. City of Irvine building codes require a plumbing permit and an inspector-witnessed pressure test before burying underground gas lines or turning on new appliances.",
    },
  ],
  conclusion: {
    heading: "Safe, Permitted Gas Line Installation",
    paragraphs: ["Never compromise on gas line sizing, cathodic protection, or pressure testing."],
    keyTakeaway: "Call (949) 539-8503 for licensed gas line installation, repair, and seismic valve estimates in OC.",
  },
};
