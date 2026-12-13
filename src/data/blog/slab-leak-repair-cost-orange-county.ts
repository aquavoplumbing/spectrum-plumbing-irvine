import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO } from "@/config/business";

export const slabLeakRepairCostOrangeCountyPost: BlogPost = {
  slug: "slab-leak-repair-cost-orange-county",
  title: "Slab Leak Repair Cost in Orange County (2026 Homeowner Guide)",
  description:
    "Compare slab leak detection, direct spot repair, overhead PEX-a reroute, and whole-home repipe costs in Orange County & Irvine. Understand what drives pricing and insurance coverage.",
  category: "Leak Detection",
  primaryKeyword: "slab leak repair cost orange county",
  secondaryKeywords: [
    "slab leak repair orange county",
    "overhead pex reroute cost irvine",
    "slab leak detection cost orange county",
    "post tension slab leak repair cost",
  ],
  publishedAt: "2026-12-13T10:00:00Z",
  updatedAt: "2026-12-13T10:00:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against California Plumbing Code (Title 24, Part 5) & Orange County Trade Benchmarks",
    reviewedAt: "2026-12-13",
  },
  featuredImage: {
    src: "/images/slab-leak-cutaway.jpg",
    alt: "Cross-section illustration of an under-slab copper pinhole leak and overhead PEX reroute in Orange County",
    caption:
      "Comparing direct slab access against non-destructive overhead PEX-a reroutes in Orange County slab-on-grade homes.",
    width: 1200,
    height: 675,
  },
  readingTime: 8,
  quickAnswer: {
    heading: "Typical Orange County Slab Leak Costs",
    text: "In Orange County, non-invasive acoustic and infrared slab leak detection typically ranges from $350 to $650. A direct localized spot repair through concrete averages $1,800 to $3,500 (excluding flooring restoration), a single-line overhead PEX-a reroute generally runs $2,200 to $4,500, and a full whole-home repipe ranges from $6,500 to $14,000+ depending on fixture count and home size.",
    highlight:
      "Homeowners insurance often covers the 'tear-out and access' portion of a sudden slab leak, even when it excludes the pipe repair itself.",
  },
  relatedServiceSlugs: [
    "slab-leak-repair-irvine-ca",
    "leak-detection-irvine-ca",
    "whole-home-copper-repiping-irvine-ca",
    "pipe-repair-and-repiping-irvine-ca",
  ],
  relatedArticleSlugs: [
    "signs-of-a-slab-leak",
    "repipe-cost-orange-county",
    "pex-vs-copper-repipe-irvine",
  ],
  references: [
    {
      title: "California Plumbing Code (Title 24, Part 5)",
      publisher: "California Building Standards Commission",
      url: "https://www.dgs.ca.gov/BSC",
      accessDate: "December 2026",
    },
  ],
  seo: {
    title: "Slab Leak Repair Cost Orange County | 2026 Pricing Guide",
    description:
      "Breakdown of slab leak repair cost in Orange County: acoustic/infrared locating, spot repair vs. overhead PEX reroute, post-tension slab considerations, and insurance tips.",
    canonical: `${BUSINESS_INFO.domain}/blog/slab-leak-repair-cost-orange-county/`,
    ogImage: "/images/slab-leak-cutaway.jpg",
    keywords: [
      "slab leak repair cost orange county",
      "slab leak repair orange county",
      "slab leak detection cost orange county",
      "overhead pex reroute cost",
      "concrete slab leak repair orange county",
    ],
  },
  published: true,
  sections: [
    {
      id: "cost-comparison-table",
      title: "Orange County Slab Leak Repair Options & Cost Ranges",
      badge: "2026 Benchmarks",
      paragraphs: [
        "Total slab leak repair cost in Orange County depends on whether the leak is on a hot or cold line, whether your foundation uses post-tension cables, and whether you repair one spot or bypass the aging copper entirely.",
      ],
      table: {
        caption: "Typical Orange County Slab Leak Cost Breakdown",
        headers: ["Service / Method", "Typical Cost Range", "Best Use Case"],
        rows: [
          ["Acoustic & Infrared Leak Detection", "$350 – $650", "Pinpointing the exact leak before any cutting"],
          ["Direct Spot Repair (Jackhammer)", "$1,800 – $3,500+", "Accessible utility/garage slab with newer pipe"],
          ["Single-Line Overhead PEX-a Reroute", "$2,200 – $4,500", "Post-tension slabs & homes with tile/hardwood"],
          ["Whole-Home PEX-a / Copper Repipe", "$6,500 – $14,000+", "2+ slab leaks or 30+ year old Type M copper"],
        ],
        footnote: "Final pricing varies by fixture count, two-story access, drywall patching, and city permit fees.",
      },
    },
    {
      id: "why-reroutes-save-money",
      title: "Why Overhead PEX Reroutes Often Cost Less Overall",
      paragraphs: [
        "While a direct slab spot repair may look slightly cheaper on paper, breaking concrete inside a kitchen or hallway requires removing and replacing matching tile, hardwood, or carpet—and still leaves the rest of the 30-year-old under-slab copper vulnerable to a second pinhole leak.",
        "An overhead PEX-a reroute abandons the buried pipe and routes new expansion PEX through attic and wall cavities, preserving your floors and eliminating future under-slab leaks on that line.",
      ],
    },
  ],
  faqs: [
    {
      id: "slc-faq-1",
      question: "Does homeowners insurance cover slab leak repair in Orange County?",
      answer:
        "Most standard HO-3 policies exclude the cost of replacing the failed pipe itself (wear and tear), but frequently cover the cost to access the leak through the concrete slab and repair resulting water damage to flooring and baseboards.",
    },
    {
      id: "slc-faq-2",
      question: "Should I repair one slab leak or repipe the whole house?",
      answer:
        "If your home is experiencing its first isolated leak, an overhead PEX-a reroute is usually sufficient. If you have had two or more pinhole leaks, a whole-home repipe is more cost-effective long term.",
    },
  ],
  conclusion: {
    heading: "Get an Upfront Orange County Slab Leak Estimate",
    paragraphs: [
      "Always start with non-invasive acoustic and infrared locating before approving concrete demolition.",
    ],
    keyTakeaway:
      "Call (949) 539-8503 for same-day slab leak detection and written repair vs. reroute estimates anywhere in Orange County.",
  },
};
