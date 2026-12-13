import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO, BUSINESS_PHONE } from "@/config/business";

export const waterHeaterLeakingFromBottomPost: BlogPost = {
  slug: "water-heater-leaking-from-bottom",
  title: "Water Heater Leaking from the Bottom: Can It Be Repaired or Replaced?",
  description:
    "Is your water heater leaking from the base or bottom seams? Learn how to distinguish between a fixable drain valve drip and internal tank failure requiring emergency replacement.",
  category: "Water Heating",
  primaryKeyword: "water heater leaking from bottom",
  secondaryKeywords: [
    "water heater leaking base irvine",
    "can a leaking water heater be repaired",
    "emergency water heater replacement orange county",
    "water heater rusted bottom leaking",
  ],
  publishedAt: "2026-10-24T19:00:00Z",
  updatedAt: "2026-10-24T19:00:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against ANSI Z21.10.1 Gas Water Heater Safety Standards & California Title 24 Energy Efficiency Codes",
    reviewedAt: "2026-10-24",
    note: "Verified for thermal expansion failure analysis, glass-lined vessel corrosion thresholds, and emergency shutoff procedures.",
  },
  featuredImage: {
    src: "/images/water-heater-leaking-bottom.jpg",
    alt: "Residential gas water heater in garage on concrete stand with water pooling from the bottom base",
    caption:
      "When internal steel tank welds corrode through the glass lining, water pools around the bottom base—an irreparable failure requiring immediate tank replacement.",
    width: 1200,
    height: 675,
  },
  readingTime: 9,
  quickAnswer: {
    heading: "The Critical Distinction: Repair vs. Replace",
    text: "Whether a leaking water heater can be repaired depends strictly on where the water originates. If water is dripping from the threaded plastic/brass drain valve or the temperature & pressure (T&P) relief discharge pipe, it can usually be repaired quickly for a modest service fee. However, if water is weeping, seeping, or pooling from beneath the metal jacket or bottom seam of the tank, the internal glass-lined steel pressure vessel has rusted through. There is NO repair, patch, or weld that can safely fix an internal tank breach—the water heater must be replaced immediately.",
    highlight:
      "A tank leaking from its base is under constant 50–70 PSI domestic water pressure. If the compromised steel ruptures completely, 40 to 75 gallons of scalding water will flood your garage, drywall, and home interior.",
  },
  relatedServiceSlugs: [
    "water-heater-repair-irvine-ca",
    "emergency-plumbing-irvine-ca",
    "tankless-water-heaters-irvine-ca",
    "gas-line-services-irvine-ca",
  ],
  relatedArticleSlugs: [
    "water-heater-not-heating",
    "tankless-water-heater-descaling-flush-guide",
    "how-to-shut-off-main-water-valve-irvine",
  ],
  references: [
    {
      title: "Water Heater Failure Analysis & Tank Longevity",
      publisher: "Plumbing-Heating-Cooling Contractors Association (PHCC)",
      url: "https://www.phccweb.org",
      accessDate: "October 2026",
    },
    {
      title: "Residential Water Heater Regulations & Safety Rules",
      publisher: "California Energy Commission",
      url: "https://www.energy.ca.gov",
      accessDate: "October 2026",
    },
  ],
  seo: {
    title: "Water Heater Leaking from Bottom?",
    description:
      "Water pooling around your water heater in Irvine? Discover if a bottom leak is a simple valve repair or a rusted tank emergency, plus how to shut it off safely.",
    canonical: `${BUSINESS_INFO.domain}/blog/water-heater-leaking-from-bottom/`,
    ogImage: "/images/water-heater-leaking-bottom.jpg",
    keywords: [
      "water heater leaking from bottom",
      "water heater leaking bottom irvine",
      "ao smith water heater leaking from bottom",
      "tankless water heater leaking from bottom",
      "water heater leaking from bottom seam",
      "reliance water heater leaking from bottom",
      "water heater leaking from bottom element",
      "what to do if water heater is leaking from bottom",
      "water pooling around water heater",
      "emergency water heater repair orange county",
      "cost to replace water heater irvine ca",
      "leaking water heater shutoff",
    ],
  },
  published: true,
  sections: [
    {
      id: "anatomy-of-a-tank-failure",
      title: "Why Water Heaters Rust Out from the Inside",
      badge: "Vessel Failure Physics",
      paragraphs: [
        "Residential water heaters consist of a heavy carbon steel cylinder lined on the interior with a porcelain enamel glass coating. To prevent water minerals from attacking microscopic fissures in the glass, manufacturers install a sacrificial anode rod (made of magnesium or aluminum).",
        "Over 6 to 10 years in South Orange County, Irvine's aggressive mineral water completely consumes the sacrificial anode rod. Once the anode rod is gone, galvanic corrosion attacks the raw steel tank seams and burner base.",
        "When the steel shell corrodes, pressurized hot water penetrates the fiberglass insulation blanket and emerges at the lowest point—the bottom rim and floor stand.",
      ],
    },
    {
      id: "diagnostic-checklist-source",
      title: "Diagnostic Checklist: Where Exactly Is the Water Coming From?",
      badge: "Source Inspection",
      paragraphs: [
        "Before assuming your tank is condemned, dry the area with a towel and trace the moisture with a flashlight:",
      ],
      table: {
        caption: "Leak Location Diagnostic: Repair vs. Replace Matrix",
        headers: ["Leak Origin", "Root Cause", "Action Required"],
        rows: [
          ["Threaded Drain Valve (Bottom)", "Degraded rubber washer or cracked plastic valve", "Repairable: Replace with full-port brass ball valve"],
          ["T&P Relief Valve Discharge Pipe", "Excessive household pressure (>80 PSI) or bad valve spring", "Repairable: Replace T&P valve or calibrate home PRV"],
          ["Top Flex Hose Connections", "Corroded dielectric union or dried rubber gasket", "Repairable: Install new stainless braided water flex lines"],
          ["Bottom Seam / Burner Compartment", "Internal glass-lined vessel rust-through", "Condemned: Emergency tank replacement required"],
        ],
      },
    },
    {
      id: "emergency-shutoff-protocol",
      title: "3 Critical Steps to Take Immediately if Your Tank Is Leaking",
      badge: "Emergency Protocol",
      paragraphs: [
        "1. Turn Off the Water Supply: Locate the cold water shutoff valve directly above the water heater (a brass gate valve wheel or quarter-turn lever) and turn it completely off clockwise. This stops pressurized water from continuously replenishing the leak.",
        "2. Shut Off the Power / Gas Source: For gas water heaters, rotate the gas control thermostat dial to 'OFF' or 'PILOT'. For electric water heaters, switch off the dedicated double-pole 30-amp circuit breaker at your main electrical panel.",
        "3. Attach a Garden Hose to the Drain Valve: If water is flooding your floor, screw a garden hose onto the bottom brass/plastic drain valve and run the open end out to a driveway or exterior drain to relieve tank water volume.",
        "When handling severe tank ruptures outside normal business hours, regional emergency plumbing specialists like [SoCal Plumbing 24/7](https://socalplumbing247.com/) emphasize keeping the incoming water supply strictly isolated until a licensed technician can safely depressurize the cylinder and coordinate an emergency replacement.",
      ],
      callout: {
        type: "safety",
        title: "Do Not Wait Overnight on a Bottom Tank Leak",
        content:
          "Internal corrosion weakens the structural integrity of the steel pressure shell. A small puddle in the morning can easily transform into a catastrophic seam rupture by evening, releasing 50 gallons of water in seconds.",
      },
    },
  ],
  faqs: [
    {
      id: "faq-lifespan-tank-irvine",
      question: "What is the average lifespan of a water heater in Irvine?",
      answer:
        "Due to Irvine's hard municipal water (15–22 GPG) and high chloramine content, conventional storage tank water heaters typically last between 8 and 11 years. Once a unit passes year 8, any bottom leak is almost guaranteed to be terminal tank corrosion.",
    },
    {
      id: "faq-same-day-replacement",
      question: "Can a leaking water heater be replaced on the same day in Irvine?",
      answer:
        "Yes! Spectrum Plumbing maintains fully stocked warehouse inventory of top-rated Bradford White and Rheem gas and electric water heaters, enabling rapid same-day emergency replacement throughout Irvine and surrounding communities.",
    },
  ],
  conclusion: {
    heading: "Fast, Safe Water Heater Replacement in Irvine",
    paragraphs: [
      "Waking up to a leaking water heater is stressful, but acting quickly prevents ruined drywall and structural framing mold. Spectrum Plumbing delivers fast same-day replacements complete with code-mandated earthquake strapping, thermal expansion tanks, and municipal permits.",
    ],
    keyTakeaway:
      "Call Spectrum Plumbing at (949) 539-8503 immediately for priority same-day emergency water heater service.",
  },
};
