import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO, BUSINESS_PHONE } from "@/config/business";

export const outdoorGasLineBbqPost: BlogPost = {
  slug: "outdoor-gas-line-installation-bbq-fire-pit-irvine",
  title: "Installing an Outdoor Gas Line in Irvine: BBQ Islands, Fire Pits & Heaters",
  description:
    "Planning an outdoor kitchen, BBQ island, gas fire table, or pool heater in Irvine? Learn about gas line trenching, polyethylene yellow pipe, BTU sizing, permits, and costs.",
  category: "Gas Line Services",
  primaryKeyword: "outdoor gas line installation irvine",
  secondaryKeywords: [
    "run gas line to fire pit cost orange county",
    "gas line for bbq island irvine ca",
    "licensed gas plumber irvine",
    "city of irvine gas pipe permit",
  ],
  publishedAt: "2026-10-24T23:30:00Z",
  updatedAt: "2026-10-24T23:30:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against Uniform Plumbing Code (UPC Chapter 12: Fuel Gas Piping) & NFPA 54 National Fuel Gas Code",
    reviewedAt: "2026-10-24",
    note: "Verified for underground MDPE burial depth minimums (18 inches), anodeless risers, tracer wire protocols, and 24-hour pressure test requirements.",
  },
  featuredImage: {
    src: "/images/outdoor-gas-line-bbq.jpg",
    alt: "Licensed gas plumber connecting underground yellow gas line with brass shutoff valve and pressure test gauge in a backyard remodel",
    caption:
      "Underground outdoor gas lines require high-density polyethylene (HDPE/MDPE) pipe with protective anodeless risers and 18-inch minimum trench burial depth.",
    width: 1200,
    height: 675,
  },
  readingTime: 10,
  quickAnswer: {
    heading: "Key Requirements for Running Outdoor Gas Lines in Irvine",
    text: "Installing an exterior natural gas line for an outdoor kitchen BBQ grill, custom fire pit, or pool heater requires three strict engineering elements: (1) Total BTU demand calculations to ensure your SoCalGas municipal meter and main trunk line can supply adequate volume (a 400k BTU pool heater plus a 100k BTU fire pit will starve a basic 250 CFH meter), (2) Code-compliant underground yellow medium-density polyethylene (MDPE) gas pipe buried at least 18 inches below grade with yellow 14-gauge copper tracer wire, and (3) A City of Irvine mechanical/plumbing permit with a certified 24-hour 30 PSI pneumatic pressure test inspected before backfilling the trench.",
    highlight:
      "Never run black iron pipe underground—black steel corrodes rapidly in Southern California soils. Professional plumbers use continuous non-corrosive polyethylene tubing transitioning above ground through factory-assembled anodeless steel risers.",
  },
  relatedServiceSlugs: [
    "gas-line-services-irvine-ca",
    "emergency-plumbing-irvine-ca",
    "pipe-repair-and-repiping-irvine-ca",
    "commercial-plumbing-irvine-ca",
  ],
  relatedArticleSlugs: [
    "earthquake-gas-shut-off-valves-irvine",
    "how-to-shut-off-main-water-valve-irvine",
    "repipe-cost-orange-county",
    "gas-line-installation-cost-orange-county",
  ],
  references: [
    {
      title: "NFPA 54 / ANSI Z223.1: National Fuel Gas Code",
      publisher: "National Fire Protection Association",
      url: "https://www.nfpa.org",
      accessDate: "October 2026",
    },
    {
      title: "Natural Gas Meter Sizing & Gas Service Standards",
      publisher: "Southern California Gas Company (SoCalGas)",
      url: "https://www.socalgas.com",
      accessDate: "October 2026",
    },
    {
      title: "Residential Outdoor Construction & Plumbing Permits",
      publisher: "City of Irvine Community Development",
      url: "https://www.cityofirvine.org",
      accessDate: "October 2026",
    },
  ],
  seo: {
    title: "Outdoor Gas Line Installation",
    description:
      "Planning a backyard BBQ island, gas fire pit, or pool heater in Irvine? Learn about gas line trenching, SoCalGas meter sizing, city permits, and costs.",
    canonical: `${BUSINESS_INFO.domain}/blog/outdoor-gas-line-installation-bbq-fire-pit-irvine/`,
    ogImage: "/images/outdoor-gas-line-bbq.jpg",
    keywords: [
      "outdoor gas line installation irvine",
      "cost to run gas line to fire pit orange county",
      "gas line bbq island irvine ca",
      "licensed gas plumber irvine",
      "trenching gas line backyard permit",
    ],
  },
  published: true,
  sections: [
    {
      id: "backyard-living-and-gas-demands",
      title: "Fueling Irvine's Outdoor Living Spaces",
      badge: "Outdoor Remodeling",
      paragraphs: [
        "In master-planned communities across Irvine—such as Portola Springs, Orchard Hills, Woodbury, and Great Park Neighborhoods—outdoor California rooms, built-in alfresco kitchens, gas fire tables, and heated in-ground spas are focal points of family entertaining.",
        "However, swapping portable 20-lb propane tanks every few weeks is inconvenient and costly. Connecting your outdoor appliances directly to your home's continuous natural gas supply provides endless fuel at a fraction of the cost.",
        "Because natural gas is volatile and odorless until mercaptan is added, fuel gas installations in the City of Irvine must strictly adhere to California Plumbing Code (CPC Title 24, Part 5) and require work by a licensed C-36 plumbing contractor.",
      ],
    },
    {
      id: "calculating-btu-capacity",
      title: "Calculating BTU Sizing: Will Your Gas Meter Handle the Load?",
      badge: "Engineering Calculations",
      paragraphs: [
        "Every gas appliance consumes a specific volume of gas measured in British Thermal Units per hour (BTU/hr). One cubic foot of natural gas produces approximately 1,000 BTUs.",
      ],
      table: {
        caption: "Typical Outdoor Appliance Gas Demands vs. Residential Supply",
        headers: ["Appliance / Feature", "Typical BTU/hr Rating", "Minimum Gas Pipe Sizing"],
        rows: [
          ["Built-in BBQ Island Grill", "45,000 – 85,000 BTU", "3/4-inch to 1-inch line"],
          ["Custom Fire Pit or Fire Table", "60,000 – 150,000 BTU", "3/4-inch to 1-inch line"],
          ["Outdoor Radiant Patio Heaters", "30,000 – 50,000 BTU each", "1/2-inch to 3/4-inch line"],
          ["Dedicated Pool / Spa Heater", "250,000 – 400,000 BTU", "1-1/4-inch to 1-1/2-inch dedicated trunk"],
          ["Standard SoCalGas Residential Meter", "250,000 BTU (250 CFH total capacity)", "Meter upgrade to 400+ CFH required if adding pool heater"],
        ],
      },
    },
    {
      id: "underground-pipe-material-and-trenching",
      title: "Underground Pipe Materials: Why Yellow Polyethylene Is Mandatory",
      badge: "Code Compliance",
      paragraphs: [
        "Plumbing codes strictly dictate how gas pipes must be buried:",
        "1. Material: Underground lines must use ASTM D2513 yellow medium-density polyethylene (MDPE). Polyethylene is completely immune to soil acidity, moisture, and chemical corrosion.",
        "2. Trench Depth: California Plumbing Code mandates a minimum burial depth of 18 inches below finished grade in residential yards (or 12 inches if buried beneath a minimum 3.5-inch continuous concrete slab).",
        "3. Anodeless Risers: Plastic pipe must NEVER emerge above ground where sunlight (UV) or accidental mechanical impact could damage it. Installers fuse the plastic pipe underground to a factory-manufactured steel 'anodeless riser' that transitions safely to rigid steel above ground.",
        "4. Tracer Wire: A 14-gauge insulated copper tracer wire is taped along the entire buried pipe length so utility locators can trace the line electronically in the future before anyone digs.",
      ],
      callout: {
        type: "safety",
        title: "Always Call 811 Before Digging",
        content:
          "Underground digging in Irvine carries severe risk of striking buried electrical conduits, irrigation mains, or telecommunications fiber. In California, calling 811 (DigAlert) at least two business days prior to any excavation is required by state law.",
      },
    },
  ],
  faqs: [
    {
      id: "faq-gas-line-cost-irvine",
      question: "How much does it cost to run a gas line to a fire pit or BBQ in Irvine?",
      answer:
        "Running a new outdoor gas line typically ranges from $1,200 to $3,500, depending on the distance from the gas meter (20 feet vs 100 feet), whether trenching through dirt or trenching beneath concrete pavers is required, and pipe diameter sizing.",
    },
    {
      id: "faq-city-irvine-gas-permit",
      question: "Do I need a city permit to add an outdoor gas line in Irvine?",
      answer:
        "Yes. The City of Irvine requires a plumbing permit. The licensed contractor pressurizes the newly installed line with air to 30 PSI on a calibrated test gauge. A city building inspector visits the property to verify the pressure gauge holds zero drop for 24 hours before the trench is backfilled.",
    },
  ],
  conclusion: {
    heading: "Fuel Your Dream Backyard Safely with Spectrum Plumbing",
    paragraphs: [
      "Bring warmth, luxury, and hassle-free cooking to your Irvine outdoor living space. Spectrum Plumbing provides end-to-end gas line design, SoCalGas meter coordination, precision trenching, and permit sign-offs.",
    ],
    keyTakeaway:
      "Call Spectrum Plumbing at (949) 539-8503 to schedule an outdoor gas line consultation for your BBQ island or fire pit today.",
  },
};
