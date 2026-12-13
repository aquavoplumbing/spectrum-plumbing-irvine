import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO } from "@/config/business";

export const smartWaterShutoffValvesPhynPost: BlogPost = {
  slug: "smart-water-shutoff-valves-phyn-irvine",
  title: "Smart Water Shutoff Valves (Phyn & Flo) in Irvine: Preventing Floods & Slab Leaks",
  description:
    "How ultrasonic smart water monitors like Phyn Plus and Flo by Moen detect micro-pinhole leaks, track pressure spikes, and automatically shut off water in Irvine homes.",
  category: "Leak Detection",
  primaryKeyword: "phyn water",
  secondaryKeywords: [
    "smart water shutoff valve irvine",
    "phyn plus installation orange county",
    "automatic water shutoff valve irvine",
    "micro leak detection smart home",
  ],
  publishedAt: "2026-12-13T11:00:00Z",
  updatedAt: "2026-12-13T11:00:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against California Plumbing Code & Insurance Mitigation Guidelines",
    reviewedAt: "2026-12-13",
  },
  featuredImage: {
    src: "/images/water-line-main-repair.jpg",
    alt: "Main water supply line with pressure reducing valve and smart shutoff valve assembly in Irvine",
    caption:
      "Installing an automatic ultrasonic smart water shutoff valve downstream of the PRV protects Irvine homes from catastrophic supply bursts and silent slab leaks.",
    width: 1200,
    height: 675,
  },
  readingTime: 6,
  quickAnswer: {
    heading: "Why Irvine Homeowners Install Smart Shutoff Valves",
    text: "Ultrasonic smart water monitors such as Phyn Plus and Flo by Moen install on your main incoming water line (downstream of the Pressure-Reducing Valve) and run nightly pressure-decay tests. They detect microscopic pinhole leaks as small as 0.01 gallons per minute and automatically close a motorized ball valve if a burst pipe or supply hose fails while you are away.",
    highlight:
      "Many California homeowners insurers offer annual premium discounts or require automatic water shutoff valves on high-value homes in Great Park, Orchard Hills, and Turtle Rock.",
  },
  relatedServiceSlugs: [
    "leak-detection-irvine-ca",
    "water-line-repair-irvine-ca",
    "slab-leak-repair-irvine-ca",
    "emergency-plumbing-irvine-ca",
  ],
  relatedArticleSlugs: [
    "signs-of-a-slab-leak",
    "failed-prv-symptoms-irvine",
    "how-to-shut-off-main-water-valve-irvine",
  ],
  references: [
    {
      title: "Smart Water Shutoff & Leak Mitigation Standards",
      publisher: "Insurance Institute for Business & Home Safety (IBHS)",
      url: "https://ibhs.org",
      accessDate: "December 2026",
    },
  ],
  seo: {
    title: "Smart Water Shutoff Valves (Phyn & Flo) in Irvine CA",
    description:
      "Protect your Irvine home from slab leaks and burst hoses with Phyn water monitors and automatic shutoff valves. Learn how installation, PRVs, and insurance discounts work.",
    canonical: `${BUSINESS_INFO.domain}/blog/smart-water-shutoff-valves-phyn-irvine/`,
    ogImage: "/images/water-line-main-repair.jpg",
    keywords: [
      "phyn water",
      "phyn smart water assistant",
      "smart water shutoff valve irvine",
      "automatic water shutoff valve orange county",
    ],
  },
  published: true,
  sections: [
    {
      id: "how-phyn-and-ultrasonic-valves-work",
      title: "How Ultrasonic Smart Water Monitors Detect Pinhole Leaks",
      badge: "Preventative Tech",
      paragraphs: [
        "Devices like Phyn Plus use high-frequency ultrasonic flow sensors and pressure transducers rather than mechanical turbine wheels. Every night at a scheduled hour when no fixtures are running, the valve briefly closes and measures pressure decay in your home's pipes.",
        "If pressure drops—even from a tiny dripping toilet flapper or an early-stage under-slab copper pinhole—you receive an instant smartphone alert before water damage compounds.",
      ],
    },
    {
      id: "irvine-prv-and-installation-tips",
      title: "Pairing Smart Shutoff Valves With a Calibrated PRV",
      paragraphs: [
        "Because Irvine street mains regularly deliver 90 to 140+ PSI, smart water shutoff valves should always be installed downstream of a properly calibrated Pressure-Reducing Valve (65–75 PSI) and a dedicated manual ball valve.",
        "If you are upgrading your main water service in Great Park, Westpark, Woodbridge, or Orchard Hills, call (949) 539-8503 to coordinate a licensed installation.",
      ],
    },
  ],
  faqs: [
    {
      id: "phyn-faq-1",
      question: "Does a Phyn or Flo smart valve require a licensed plumber to install?",
      answer:
        "Yes. Inline automatic shutoff valves must be cut into the main 3/4-inch or 1-inch copper/PEX supply line downstream of the PRV and require a nearby GFCI electrical outlet and Wi-Fi signal.",
    },
  ],
  conclusion: {
    heading: "24/7 Automated Flood Protection",
    paragraphs: [
      "Combining a calibrated PRV with an ultrasonic smart water shutoff valve is one of the highest-ROI upgrades for Irvine homeowners.",
    ],
    keyTakeaway:
      "Call (949) 539-8503 to schedule smart water shutoff valve installation or main line PRV testing in Irvine.",
  },
};
