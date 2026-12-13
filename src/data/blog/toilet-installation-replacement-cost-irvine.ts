import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO } from "@/config/business";

export const toiletInstallationCostPost: BlogPost = {
  slug: "toilet-installation-replacement-cost-irvine",
  title: "Toilet Installation & Replacement Cost in Irvine (Plus Common Parts Guide)",
  description:
    "2026 cost guide for toilet installation and replacement in Irvine & Orange County, plus how to measure rough-in/seat sizes and when to swap a flapper, fill valve, or wax ring.",
  category: "Fixtures & Repairs",
  primaryKeyword: "toilet installation cost",
  secondaryKeywords: [
    "toilet replacement cost",
    "cost of toilet installation",
    "new toilet installation cost",
    "toilet flapper replacement",
    "toilet fill valve replacement",
  ],
  publishedAt: "2026-12-13T13:15:00Z",
  updatedAt: "2026-12-13T13:15:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against California WaterSense 1.28 GPF & UPC Closet Flange Standards",
    reviewedAt: "2026-12-13",
  },
  featuredImage: {
    src: "/images/toilet-plumbing-repair.jpg",
    alt: "Licensed plumber installing a WaterSense 1.28 GPF toilet and new wax ring in Irvine",
    caption: "California code mandates 1.28 GPF WaterSense high-efficiency toilets for all new installations.",
    width: 1200,
    height: 675,
  },
  readingTime: 6,
  quickAnswer: {
    heading: "Typical Irvine Toilet Installation & Repair Costs",
    text: "Professional toilet installation in Irvine typically costs $250 to $550 for labor (including new wax ring, closet bolts, and braided supply line) or $550 to $1,100+ when a new WaterSense 1.28 GPF toilet and haul-away are supplied. Minor repairs like flapper, fill valve, or handle replacement usually run $150 to $300.",
    highlight: "If the closet flange is cracked or below finished tile height, flange repair adds $150–$350 to prevent subfloor leaks.",
  },
  relatedServiceSlugs: [
    "toilet-repair-irvine-ca",
    "kitchen-and-bathroom-remodel-irvine-ca",
    "clogged-drain-repair-irvine-ca",
  ],
  relatedArticleSlugs: [
    "toilet-keeps-running-ghost-flushing-fix",
    "toilet-gurgling-shower-drain-causes",
    "failed-prv-symptoms-irvine",
  ],
  references: [
    { title: "EPA WaterSense Toilets", publisher: "U.S. EPA", url: "https://www.epa.gov/watersense", accessDate: "December 2026" },
  ],
  seo: {
    title: "Toilet Installation & Replacement Cost Irvine (2026 Guide)",
    description: "2026 toilet installation & replacement cost in Irvine & Orange County, plus flange, flapper, fill valve, and seat measurement tips.",
    canonical: `${BUSINESS_INFO.domain}/blog/toilet-installation-replacement-cost-irvine/`,
    ogImage: "/images/toilet-plumbing-repair.jpg",
    keywords: [
      "toilet installation cost",
      "toilet replacement cost",
      "cost of toilet installation",
      "new toilet installation cost",
      "how to measure a toilet seat for replacement",
    ],
  },
  published: true,
  sections: [
    {
      id: "seat-and-rough-in-measurement",
      title: "How to Measure for a Toilet or Seat Replacement",
      badge: "Homeowner Checklist",
      paragraphs: [
        "Before buying a replacement toilet, measure from the finished wall behind the tank (not the baseboard) to the center of the floor closet bolts—standard Irvine homes use a 12-inch rough-in, though some older bathrooms have 10- or 14-inch rough-ins.",
        "For a toilet seat replacement, measure from the center of the two rear mounting holes straight to the front edge of the porcelain bowl: ~16.5 inches is Round, and ~18.5 inches is Elongated.",
      ],
    },
  ],
  faqs: [
    {
      id: "tic-faq-1",
      question: "When should I replace a toilet instead of repairing the flapper or fill valve?",
      answer: "Replace the toilet if the porcelain bowl or tank has a hairline crack, if it's a pre-1994 high-flow unit wasting water, or if internal rim jets are permanently calcified from hard water.",
    },
  ],
  conclusion: {
    heading: "Leak-Free Toilet Installation & Flange Repair",
    paragraphs: ["Proper wax ring sealing and angle-stop inspection protect hardwood and tile floors from silent leaks."],
    keyTakeaway: "Call (949) 539-8503 for same-day toilet installation, flange repair, or replacement in Irvine.",
  },
};
