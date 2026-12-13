import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO, BUSINESS_PHONE } from "@/config/business";

export const lowWaterPressureSingleFaucetPost: BlogPost = {
  slug: "low-water-pressure-single-faucet-shower",
  title: "Low Water Pressure in Only One Faucet or Shower: How to Diagnose",
  description:
    "Troubleshoot low water pressure isolated to a single kitchen sink, bathroom faucet, or shower in Irvine. Step-by-step diagnostic for aerators, cartridges, supply lines, and scale.",
  category: "Kitchen & Bath",
  primaryKeyword: "low water pressure in one faucet",
  secondaryKeywords: [
    "shower low water pressure cartridge fix",
    "clogged faucet aerator hard water irvine",
    "single faucet low hot water pressure",
    "faucet cartridge replacement orange county",
  ],
  publishedAt: "2026-10-24T23:00:00Z",
  updatedAt: "2026-10-24T23:00:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against ASME A112.18.1/CSA B125.1 Plumbing Supply Fittings Performance Standards",
    reviewedAt: "2026-10-24",
    note: "Verified for pressure-balancing spool valve operation, ceramic disc cartridge tolerances, and calcium mineral clearing protocols.",
  },
  featuredImage: {
    src: "/images/low-water-pressure-faucet.jpg",
    alt: "Professional plumber inspecting under-sink angle stop shutoff valves and faucet supply lines in a modern kitchen",
    caption:
      "When low water pressure is isolated to a single faucet or showerhead, the culprit is almost always localized mineral scale clogging the aerator or internal mixing cartridge.",
    width: 1200,
    height: 675,
  },
  readingTime: 8,
  quickAnswer: {
    heading: "Isolated vs. Whole-House Water Pressure",
    text: "If low water pressure affects every fixture in your home, the problem is your main shutoff valve or failed Pressure Reducing Valve (PRV). But if only ONE faucet or shower has weak flow while other rooms have vigorous pressure, the issue is strictly localized. In Irvine homes, 90% of isolated low-pressure issues are caused by: (1) calcium sediment blocking the tiny mesh faucet aerator screen, (2) mineral scale or debris seizing the internal ceramic mixing cartridge, (3) a partially closed under-sink angle stop valve, or (4) a seized pressure-balancing spool inside the shower valve.",
    highlight:
      "Do NOT hire an expensive whole-house pressure inspection if only your kitchen faucet or master shower is slow—unscrewing and cleaning the aerator or replacing the $25-$50 cartridge usually resolves the issue completely.",
  },
  relatedServiceSlugs: [
    "faucet-and-sink-repair-irvine-ca",
    "water-line-repair-irvine-ca",
    "toilet-repair-irvine-ca",
    "emergency-plumbing-irvine-ca",
  ],
  relatedArticleSlugs: [
    "failed-prv-symptoms-irvine",
    "irvine-hard-water-plumbing",
    "toilet-keeps-running-ghost-flushing-fix",
    "faucet-sink-installation-cost-irvine",
    "shower-valve-repair-replacement-cost-irvine",
  ],
  references: [
    {
      title: "Plumbing Fixture Fittings and Flow Rates (ASME A112.18.1)",
      publisher: "American Society of Mechanical Engineers",
      url: "https://www.asme.org",
      accessDate: "October 2026",
    },
    {
      title: "Maintaining Faucet Aerators in Hard Water Regions",
      publisher: "Water Quality Association (WQA)",
      url: "https://www.wqa.org",
      accessDate: "October 2026",
    },
  ],
  seo: {
    title: "Low Water Pressure in One Faucet?",
    description:
      "Weak flow in a single sink or shower in Irvine? Step-by-step diagnostic guide to clean mineral-choked aerators, replace shower cartridges, and restore pressure.",
    canonical: `${BUSINESS_INFO.domain}/blog/low-water-pressure-single-faucet-shower/`,
    ogImage: "/images/low-water-pressure-faucet.jpg",
    keywords: [
      "low water pressure one faucet irvine",
      "shower low pressure cartridge replacement",
      "clogged aerator hard water",
      "kitchen faucet weak stream",
      "faucet repair plumber irvine ca",
    ],
  },
  published: true,
  sections: [
    {
      id: "the-step-by-step-diagnostic-tree",
      title: "The Step-by-Step Diagnostic Hierarchy",
      badge: "Diagnostic Workflow",
      paragraphs: [
        "Follow this elimination process from the easiest, zero-cost fix to internal mechanical parts:",
      ],
      subsections: [
        {
          id: "step-1-inspect-the-aerator",
          title: "Step 1: Check and Clean the Faucet Aerator (Takes 2 Minutes)",
          paragraphs: [
            "At the tip of your faucet spout is a screw-on mesh diffuser called an aerator. In Irvine, calcium flakes break loose from water heater tanks and supply lines, lodging directly against the aerator screen.",
            "Unscrew the aerator counter-clockwise (use a towel and pliers if stuck). Tap the screen into the sink—you will likely see white and blue-green chalky grit. Soak the aerator in a small cup of warm white vinegar for 30 minutes to dissolve calcification, rinse, and screw it back on.",
          ],
        },
        {
          id: "step-2-test-hot-vs-cold",
          title: "Step 2: Compare Hot vs. Cold Water Flow Separately",
          paragraphs: [
            "Turn on only cold water, then turn on only hot water. If cold water blasts with full force but hot water trickles, the restriction is on the hot water distribution line—often a kinked hot supply flex hose beneath the sink or mineral buildup inside the hot-side inlet of the cartridge.",
          ],
        },
        {
          id: "step-3-under-sink-angle-stops",
          title: "Step 3: Inspect Under-Sink Angle Stop Shutoff Valves",
          paragraphs: [
            "Look under the sink at the oval shutoff handles on the wall. Over decades in hard water, older multi-turn gate valves can have broken internal stems that leave the gate partially closed even when the knob appears open.",
          ],
        },
      ],
    },
    {
      id: "shower-low-pressure-cartridge-spool",
      title: "Why Only the Shower Has Low Pressure (Pressure-Balancing Valves)",
      badge: "Shower Valve Mechanics",
      paragraphs: [
        "Modern shower valves (Moen, Kohler, Delta) contain a code-mandated pressure-balancing spool cartridge designed to protect bathers from scalding if someone flushes a toilet elsewhere in the house.",
        "The cartridge features a sliding brass or stainless piston that senses differential pressure between hot and cold inlets. In Irvine's 15–22 GPG hard water, calcium deposits freeze this sliding spool in a halfway position. When this occurs, water flow drops to a trickle, or the shower refuses to produce hot water even though sink faucets nearby are piping hot.",
        "Replacing the shower cartridge (such as a Moen 1222 or Delta 13/14 series) immediately restores factory water pressure and precise temperature regulation.",
      ],
    },
  ],
  faqs: [
    {
      id: "faq-vinegar-soak-showerhead",
      question: "How do I clear hard water scale out of a rain showerhead?",
      answer:
        "Fill a plastic ziplock bag halfway with warm distilled white vinegar. Slip the bag over the showerhead until all rubber spray nozzles are fully submerged, secure it with a rubber band, and let it soak for 2 hours. Scrub the rubber nozzles with an old toothbrush to pop free hardened calcium crystals.",
    },
    {
      id: "faq-cartridge-stuck-in-faucet",
      question: "What if my faucet cartridge is frozen stuck inside the valve body?",
      answer:
        "Mineral bonding can cement brass or plastic cartridges to the valve housing. Attempting to force it with pliers can twist and fracture copper supply lines inside the wall. Professional plumbers use specialized cartridge pullers (like the Moen Cartridge Extractor) to safely remove frozen cartridges without wall damage.",
    },
  ],
  conclusion: {
    heading: "Restore Full Water Flow with Spectrum Plumbing",
    paragraphs: [
      "You don't have to tolerate a sluggish kitchen sink or weak shower spray. Spectrum Plumbing carries replacement cartridges for all major fixture brands (Moen, Delta, Kohler, Grohe, Pfister) and can quickly restore full, invigorating water pressure.",
    ],
    keyTakeaway:
      "Call Spectrum Plumbing at (949) 539-8503 to diagnose and resolve low fixture water pressure today.",
  },
};
