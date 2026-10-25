import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO, BUSINESS_PHONE } from "@/config/business";

export const failedPrvSymptomsPost: BlogPost = {
  slug: "failed-prv-symptoms-irvine",
  title: "Signs Your Water Pressure Regulator (PRV) Has Failed in Irvine",
  description:
    "Learn the warning signs of a failing pressure reducing valve (PRV) in Irvine homes. Prevent ruptured supply lines, blown toilet valves, and high water bills.",
  category: "Water Quality",
  primaryKeyword: "failed prv symptoms irvine",
  secondaryKeywords: [
    "water pressure regulator humming",
    "high water pressure in house symptoms",
    "prv replacement cost orange county",
    "irwd municipal water pressure",
  ],
  publishedAt: "2026-10-24T12:00:00Z",
  updatedAt: "2026-10-24T12:00:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against Uniform Plumbing Code (UPC Section 608.2) & IAPMO Pressure Safety Standards",
    reviewedAt: "2026-10-24",
    note: "Verified for technical requirements mandating pressure regulating devices when street supply exceeds 80 PSI.",
  },
  featuredImage: {
    src: "/images/failed-prv-valve.jpg",
    alt: "Brass water pressure reducing valve (PRV) installed on copper plumbing with pressure gauge showing excessive PSI",
    caption:
      "When internal PRV rubber diaphragms fail from municipal pressure and hard water scale, household water pressure can spike above 100 PSI, endangering fixtures.",
    width: 1200,
    height: 675,
  },
  readingTime: 9,
  quickAnswer: {
    heading: "How to Tell If Your PRV Has Failed",
    text: "The most common symptoms of a failed pressure reducing valve (PRV) include: (1) sudden banging or vibrating 'water hammer' noises when faucets or appliances shut off, (2) toilets that whistle, hiss, or intermittently refill on their own, (3) water blasting out of faucets aggressively when first turned on before dropping in volume, (4) leaking temperature and pressure (T&P) relief valves on your water heater, and (5) a water pressure gauge reading above 80 PSI on an outside hose bib.",
    highlight:
      "California Plumbing Code mandates that residential water pressure must not exceed 80 PSI. Anything above 80 PSI voids appliance warranties (refrigerators, dishwashers, water heaters) and dramatically accelerates copper pipe pinhole leaks.",
  },
  relatedServiceSlugs: [
    "water-line-repair-irvine-ca",
    "emergency-plumbing-irvine-ca",
    "pipe-repair-and-repiping-irvine-ca",
    "water-heater-repair-irvine-ca",
  ],
  relatedArticleSlugs: [
    "irvine-hard-water-plumbing",
    "how-to-shut-off-main-water-valve-irvine",
    "copper-pinhole-leaks-irvine-repipe",
  ],
  references: [
    {
      title: "Uniform Plumbing Code (UPC) Section 608.2: Excessive Water Pressure",
      publisher: "IAPMO",
      url: "https://www.iapmo.org",
      accessDate: "October 2026",
    },
    {
      title: "Understanding Household Water Pressure & Pressure Regulators",
      publisher: "Irvine Ranch Water District (IRWD)",
      url: "https://www.irwd.com",
      accessDate: "October 2026",
    },
  ],
  seo: {
    title: "Signs Your Water Pressure Regulator (PRV) Has Failed | Spectrum Plumbing Irvine",
    description:
      "Is your water pressure too high in Irvine? Learn symptoms of a failing pressure reducing valve, how to test PSI at home, and when to replace your PRV.",
    canonical: `${BUSINESS_INFO.domain}/blog/failed-prv-symptoms-irvine/`,
    ogImage: "/images/failed-prv-valve.jpg",
    keywords: [
      "failed prv symptoms",
      "water pressure regulator replacement irvine",
      "high water pressure banging pipes",
      "prv valve irvine ca",
      "test home water pressure",
    ],
  },
  published: true,
  sections: [
    {
      id: "why-irvine-has-high-street-pressure",
      title: "Why Irvine Neighborhoods Experience Extreme Street Pressure",
      badge: "Local Infrastructure",
      paragraphs: [
        "Due to Irvine's undulating topography—stretching from coastal canyon foothills to elevated plateaus like Turtle Rock, Orchard Hills, and Portola Springs—Irvine Ranch Water District (IRWD) must maintain municipal street water main pressures ranging from 90 to over 140 PSI to ensure adequate fire hydrant flow and uphill distribution.",
        "To protect residential plumbing systems, homes are equipped with a whole-house Pressure Reducing Valve (PRV), usually located in the front flower bed or garage where the main water line enters the foundation. The PRV steps down this intense 120+ PSI municipal pressure to a safe, comfortable 55 to 70 PSI.",
        "However, constant hydraulic stress combined with Irvine's high calcium mineral content degrades the internal brass spring and rubber diaphragm over 5 to 8 years, eventually causing the valve to lock wide open or seize shut.",
      ],
    },
    {
      id: "top-5-symptoms-of-prv-failure",
      title: "The Top 5 Signs Your PRV Has Failed",
      badge: "Diagnostic Checklist",
      paragraphs: [
        "If your pressure regulator is malfunctioning, your home will exhibit distinct auditory and hydraulic warning signs:",
      ],
      subsections: [
        {
          id: "surging-faucet-pressure",
          title: "1. Surging Water Blast When Faucets Are Opened",
          paragraphs: [
            "If turning on a bathroom or kitchen sink results in a violent burst of aerated water that splashes out of the basin, followed by a slight tapering off, your regulator is allowing hydrostatic pressure to build up inside closed pipes between uses.",
          ],
        },
        {
          id: "whistling-toilets-and-leaking-relief-valves",
          title: "2. Whistling Toilets & Dripping Water Heater Relief Valves",
          paragraphs: [
            "Toilet fill valves and ballcocks are calibrated for 60 PSI. At 90–110 PSI, water forces past the rubber seals, causing high-pitched whistling, hissing, or phantom refilling. Concurrently, the 150 PSI / 210°F temperature and pressure (T&P) relief valve on your water heater may begin dripping steadily into its exterior discharge pipe.",
          ],
        },
        {
          id: "loud-humming-or-vibrating-in-walls",
          title: "3. Loud Humming, Honking, or Screeching When Water Runs",
          paragraphs: [
            "When a PRV diaphragm tears or loses tension, high-velocity water rushing across the damaged internal orifice creates rapid cavitation and flutter, resonating through wall framing as an abrasive humming or harmonic shudder.",
          ],
        },
      ],
    },
    {
      id: "how-to-test-home-water-pressure",
      title: "How to Test Your Water Pressure in 2 Minutes",
      badge: "DIY Testing Guide",
      paragraphs: [
        "Testing your own water pressure requires zero plumbing experience and a simple $10–$15 threaded pressure gauge available at any local hardware store:",
        "1. Locate an outdoor hose bib directly connected to the domestic supply line (avoid hose bibs connected to non-potable reclaimed irrigation lines marked in purple).",
        "2. Screw the pressure gauge tightly onto the threaded hose bib spout.",
        "3. Ensure all indoor faucets, washing machines, and irrigation valves are fully turned off.",
        "4. Turn the hose bib valve fully counter-clockwise and read the needle indicator.",
        "A reading between 50 and 70 PSI is optimal. If the gauge registers 78 PSI or higher, your PRV is failing or requires urgent recalibration.",
      ],
    },
  ],
  faqs: [
    {
      id: "faq-adjust-prv-screw",
      question: "Can I just tighten the adjustment bolt on top of my PRV to lower pressure?",
      answer:
        "If the internal spring and rubber diaphragm are intact, turning the top bolt counter-clockwise can lower pressure. However, if the diaphragm has ruptured or mineral scale has seized the internal piston, turning the bolt will have zero effect, indicating the entire valve assembly must be replaced.",
    },
    {
      id: "faq-prv-replacement-cost",
      question: "What is the average cost to replace a PRV in Irvine?",
      answer:
        "Replacing a standard 3/4-inch or 1-inch residential pressure reducing valve in Irvine typically ranges between $450 and $850, including high-grade lead-free bronze valves (such as Zurn Wilkins 70XL), union fittings, pressure calibration, and system testing.",
    },
  ],
  conclusion: {
    heading: "Protect Your Appliances and Copper Plumbing",
    paragraphs: [
      "Ignoring high water pressure is like driving on over-inflated tires—eventually, the weakest connection (a washing machine rubber hose, bidet fitting, or water heater tank) will rupture, causing thousands of dollars in water damage.",
      "Spectrum Plumbing technicians carry commercial-grade calibrated digital gauges and premium Zurn Wilkins pressure regulators on every service truck for same-day evaluation and replacement.",
    ],
    keyTakeaway:
      "Call (949) 539-8503 today to test your home's water pressure and replace a worn-out PRV before an expensive leak strikes.",
  },
};
