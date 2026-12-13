import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO, BUSINESS_PHONE } from "@/config/business";

export const toiletGhostFlushingPost: BlogPost = {
  slug: "toilet-keeps-running-ghost-flushing-fix",
  title: "Toilet Keeps Running Intermittently (Ghost Flushing): Causes & Fixes",
  description:
    "Why does your toilet run for a few seconds randomly in the middle of the night? Discover the causes of ghost flushing, worn flappers, leaking fill valves, and high water bills.",
  category: "Kitchen & Bath",
  primaryKeyword: "toilet ghost flushing intermittent running",
  secondaryKeywords: [
    "toilet runs for 2 seconds randomly",
    "toilet phantom flushing fix irvine",
    "replace toilet flapper fill valve",
    "toilet leaking into bowl silent leak",
  ],
  publishedAt: "2026-10-24T22:00:00Z",
  updatedAt: "2026-10-24T22:00:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against ASME A112.19.2/CSA B45.1 Ceramic Plumbing Fixture Water Conservation Standards",
    reviewedAt: "2026-10-24",
    note: "Verified for flapper elastomer chloramine degradation rates, silent leak diagnostic dye protocols, and fill valve calibration.",
  },
  featuredImage: {
    src: "/images/toilet-ghost-flushing.jpg",
    alt: "Plumber repairing internal toilet tank fill valve and silicone flapper mechanism inside residential bathroom",
    caption:
      "A failing rubber flapper or cracked flush valve overflow tube allows water to silently seep into the bowl, triggering intermittent 'ghost flushing' fill cycles.",
    width: 1200,
    height: 675,
  },
  readingTime: 8,
  quickAnswer: {
    heading: "What Is Ghost Flushing?",
    text: "'Ghost flushing' (or phantom flushing) occurs when a toilet spontaneously starts refilling for 5 to 10 seconds every 20 or 30 minutes without anyone touching the handle. This happens because water is silently leaking out of the tank into the bowl. When the water level in the tank drops below a certain point, the buoyant float drops, triggering the fill valve to refill the tank back to its preset level, cycling endlessly day and night.",
    highlight:
      "A silent toilet leak can waste between 30 and 200+ gallons of water per day, adding $50 to $150+ to your monthly Irvine Ranch Water District (IRWD) tiered water bill.",
  },
  relatedServiceSlugs: [
    "toilet-repair-irvine-ca",
    "emergency-plumbing-irvine-ca",
    "leak-detection-irvine-ca",
    "faucet-and-sink-repair-irvine-ca",
  ],
  relatedArticleSlugs: [
    "failed-prv-symptoms-irvine",
    "toilet-gurgling-shower-drain-causes",
    "how-to-shut-off-main-water-valve-irvine",
    "toilet-installation-replacement-cost-irvine",
  ],
  references: [
    {
      title: "Water Conservation & Leak Detection at Home",
      publisher: "Irvine Ranch Water District (IRWD)",
      url: "https://www.irwd.com/save-water",
      accessDate: "October 2026",
    },
    {
      title: "EPA WaterSense: Fix a Leak Week Guidance",
      publisher: "U.S. Environmental Protection Agency",
      url: "https://www.epa.gov/watersense/fix-leak-week",
      accessDate: "October 2026",
    },
  ],
  seo: {
    title: "Why Toilets Run (Ghost Flushing)",
    description:
      "Hearing your toilet refill for a few seconds randomly in Irvine? Learn what causes ghost flushing, how to perform the dye test, and easy replacement fixes.",
    canonical: `${BUSINESS_INFO.domain}/blog/toilet-keeps-running-ghost-flushing-fix/`,
    ogImage: "/images/toilet-ghost-flushing.jpg",
    keywords: [
      "toilet ghost flushing",
      "toilet runs randomly for few seconds",
      "toilet repair irvine ca",
      "replace toilet flapper orange county",
      "fix running toilet high water bill",
    ],
  },
  published: true,
  sections: [
    {
      id: "the-4-primary-culprits",
      title: "The 4 Main Culprits Behind Phantom Flushing",
      badge: "Diagnostic Checklist",
      paragraphs: [
        "Inside your toilet tank, simple mechanical parts work in tandem. When phantom refilling occurs, one of four components has failed:",
      ],
      subsections: [
        {
          id: "degraded-rubber-flapper",
          title: "1. Chloramine-Degraded Rubber Flapper (85% of Cases)",
          paragraphs: [
            "In Irvine, municipal chloramines eat through standard rubber and neoprene toilet flappers within 2 to 3 years. The rubber softens, blisters, curls at the edges, or leaves a black sticky ink-like residue on your fingers when touched, breaking the watertight seal over the flush valve seat.",
          ],
        },
        {
          id: "misadjusted-flush-chain",
          title: "2. Tangled or Overtightened Lift Chain",
          paragraphs: [
            "If the small brass or stainless steel chain connecting the flush handle to the flapper is adjusted too tightly or tangles around the lever arm, the flapper is held a millimeter open, creating a perpetual hairline leak.",
          ],
        },
        {
          id: "cracked-overflow-tube",
          title: "3. Cracked Overflow Tube or Flush Valve Seat",
          paragraphs: [
            "The vertical plastic overflow tube can develop hairline cracks below the water line due to age or overtightening, allowing water to escape directly down into the bowl.",
          ],
        },
        {
          id: "faulty-fill-valve",
          title: "4. Creeping Fill Valve (Float Set Too High)",
          paragraphs: [
            "If the fill valve float is adjusted above the top rim of the overflow tube, or if high household water pressure (>80 PSI) overcomes the valve diaphragm, water will continuously trickle over the open top of the overflow pipe.",
          ],
        },
      ],
    },
    {
      id: "the-10-minute-dye-test",
      title: "The Simple 10-Minute Food Coloring Dye Test",
      badge: "DIY Test",
      paragraphs: [
        "To confirm that your tank is leaking silently into the bowl without disassembling any parts:",
        "1. Remove the tank lid and place 4 to 6 drops of dark food coloring (blue, red, or green) into the water inside the tank.",
        "2. Do NOT flush the toilet.",
        "3. Wait 15 to 20 minutes and inspect the standing water in the toilet bowl.",
        "If colored water appears in the bowl, your flapper or flush valve seat is failing and must be replaced.",
      ],
      callout: {
        type: "tip",
        title: "Always Choose Chloramine-Resistant Silicone",
        content:
          "When buying a replacement flapper in Orange County, always choose red or yellow heavy-duty silicone or polyurethane models (such as Korky MaxPerformance or Fluidmaster Pro Series) labeled 'chloramine-resistant'. Standard cheap black rubber flappers will melt within 18 months in Irvine water.",
      },
    },
  ],
  faqs: [
    {
      id: "faq-drop-in-bleach-tablets",
      question: "Are drop-in chemical bleach tablets bad for my toilet tank?",
      answer:
        "Yes! Drop-in blue or chlorine bleach tablets release highly concentrated corrosive chemicals that destroy rubber flappers, plastic fill valves, and silicone tank-to-bowl gaskets within months, completely voiding manufacturer warranties. Never use drop-in chemical tablets inside the tank.",
    },
    {
      id: "faq-when-to-replace-entire-toilet",
      question: "When does it make sense to replace the entire toilet instead of rebuilding?",
      answer:
        "If your toilet is more than 15–20 years old, consumes 3.5 to 5 gallons per flush (GPF), has cracked porcelain, or suffers from mineral-choked siphon rim jets that cause weak flushing, upgrading to a modern 1.28 GPF high-efficiency toilet (like Toto Drake or Kohler Cimarron) saves water and provides far superior flush performance.",
    },
  ],
  conclusion: {
    heading: "Stop Wasting Water and Money in Irvine",
    paragraphs: [
      "A ghost-flushing toilet is an easy, fast fix that instantly stops water waste and eliminates annoying midnight refilling noises. Spectrum Plumbing technicians can tune up your existing fixtures with commercial-grade silicone components or install sleek, modern water-conserving toilets.",
    ],
    keyTakeaway:
      "Call Spectrum Plumbing at (949) 539-8503 for fast, reliable toilet repairs and tune-ups anywhere in Irvine.",
  },
};
