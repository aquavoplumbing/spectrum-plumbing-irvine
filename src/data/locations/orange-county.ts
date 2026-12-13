import { LocationPageData } from "@/types/location";
import { BUSINESS_INFO, BUSINESS_PHONE } from "@/config/business";

export const orangeCountyLocationData: LocationPageData = {
  slug: "orange-county",
  name: "Orange County",
  fullName: "Orange County, CA",
  city: "Orange County",
  state: "California",
  stateCode: "CA",
  zipCodes: [
    "92602",
    "92603",
    "92604",
    "92606",
    "92612",
    "92614",
    "92617",
    "92618",
    "92620",
    "92626",
    "92627",
    "92630",
    "92656",
    "92660",
    "92677",
    "92688",
    "92780",
    "92801",
    "92831",
    "92865",
  ],
  published: true,

  seo: {
    title: "Orange County Plumber | Drain & Slab Leaks",
    description:
      "24/7 Orange County plumbing dispatch for drain cleaning, slab leak repair, infrared leak detection, sewer repair & water heaters. Call (949) 539-8503.",
    canonical: `${BUSINESS_INFO.domain}/service-areas/orange-county/`,
    primaryKeyword: "Orange County plumbing services",
    secondaryKeywords: [
      "drain cleaning orange county",
      "drain cleaning orange county ca",
      "slab leak repair orange county",
      "slab leaks orange county",
      "water leak detection orange county",
      "leak detection orange county",
      "hidden leak detection orange county",
      "sewer line repair orange county",
      "orange county sewer inspection",
      "hydro jetting orange county",
      "gas line in orange county",
      "water line in orange county",
      "water heater repair orange county",
      "commercial plumbing contractor orange county",
    ],
    ogImage: "/images/hero-irvine-plumber.jpg",
  },

  hero: {
    eyebrow: "ORANGE COUNTY PLUMBING, DRAIN & SLAB LEAK DISPATCH",
    heading: "Plumbing, Drain Cleaning & Slab Leak Repair in Orange County, CA",
    description:
      "Need fast, licensed plumbing help anywhere in Orange County? Spectrum Plumbing Irvine connects homeowners, HOAs, and commercial properties across Irvine, Tustin, Costa Mesa, Newport Beach, Lake Forest, Mission Viejo, Laguna Niguel, Anaheim, Fullerton, and Santa Ana with vetted C-36 plumbing specialists for drain cleaning, slab leak repair, infrared leak detection, sewer line repair, gas lines, and water heaters. Call (949) 539-8503 for 24/7 dispatch.",
    image: "/images/hero-irvine-plumber.jpg",
    imageAlt: "Licensed Orange County plumbing specialist dispatching for drain cleaning and slab leak repair",
    ctaText: `Call ${BUSINESS_PHONE.display}`,
    telemetryBadges: [
      {
        icon: "MapPin",
        title: "Countywide Coverage",
        subtitle: "Central, South & North OC",
      },
      {
        icon: "Activity",
        title: "Slab & Leak Specialists",
        subtitle: "Infrared & Acoustic Locating",
      },
      {
        icon: "PhoneCall",
        title: "24/7 Direct Dispatch",
        subtitle: "Call (949) 539-8503",
      },
    ],
  },

  highlights: [
    {
      icon: "Droplets",
      title: "OC Drain Cleaning & Hydro Jetting",
      metric: "4,000 PSI Scouring",
      description:
        "Commercial drain cleaning, rooter cabling, and rotary hydro jetting for stubborn clogs, grease, and tree roots across Orange County.",
    },
    {
      icon: "Activity",
      title: "Orange County Slab Leak Repair",
      metric: "Non-Invasive Locating",
      description:
        "Acoustic and infrared thermal leak detection paired with overhead PEX-a reroutes to protect concrete slab foundations.",
    },
    {
      icon: "Flame",
      title: "Gas & Main Water Line Services",
      metric: "Code-Compliant",
      description:
        "Manometer gas leak testing, seismic shutoff valves, trenchless main water line replacement, and PRV calibration.",
    },
    {
      icon: "PhoneCall",
      title: "24/7 OC Emergency Dispatch",
      metric: "Immediate Triage",
      description:
        "Direct telephone connection to experienced local trade professionals for burst pipes, sewer backups, and leaking water heaters.",
    },
  ],

  overview: {
    heading: "Comprehensive Plumbing Solutions Across Orange County, California",
    paragraphs: [
      "From 1960s and 1970s ranch tracts in Anaheim, Fullerton, Santa Ana, and Costa Mesa to hillside estates in Newport Beach, Turtle Rock, Laguna Niguel, and Mission Viejo, Orange County properties share distinct regional plumbing stressors. Hard municipal water averaging 10 to 18 grains per gallon (gpg) accelerates scale buildup inside tankless and storage water heaters, while gravity-fed foothill water mains frequently deliver 90 to 140+ PSI—requiring properly calibrated Pressure-Reducing Valves (PRVs) to prevent blown supply lines.",
      "Sub-slab copper pinhole leaks are one of the highest-frequency emergencies across Orange County's slab-on-grade homes. Rather than relying on destructive jackhammering, our network utilizes electronic acoustic ground microphones and FLIR thermal infrared cameras to pinpoint hidden water leaks beneath concrete, tile, and hardwood—followed by surgical overhead PEX-a reroutes or whole-home repiping.",
      "For commercial property managers, restaurants, and HOA boards, we also coordinate sewer camera inspections, 4,000 PSI hydro jetting, trenchless CIPP sewer relining, commercial backflow testing and certification, sump pump replacements, and earthquake gas shutoff valve installations across Orange County.",
    ],
    image: "/images/slab-leak-inspection.jpg",
    imageAlt: "Orange County plumber performing non-invasive acoustic and thermal slab leak detection",
    residentialContext: {
      constructionEra: "1950s Legacy Tracts through 2020s Master-Planned Communities",
      foundationType: "Concrete Slab-on-Grade, Post-Tension Slabs & Raised Foundations",
      pipeInfrastructure: "Type M/L Copper, Galvanized Steel, PEX-a, Cast Iron & Clay Laterals",
      waterCharacteristics: "Moderately Hard to Very Hard (10–18 GPG) with High Foothill PSI",
      hoaGuidelines: "City Building Permits, IRWD / OCWD Backflow & HOA Compliance",
    },
    localHighlights: [
      "Orange County drain cleaning, motorized rooter service & 4,000 PSI hydro jetting",
      "Non-invasive Orange County slab leak detection, infrared locating & PEX reroutes",
      "Main sewer line repair, HD sewer camera inspection & trenchless CIPP pipe lining",
      "Gas line repair, seismic earthquake shutoff valves, water line repair & water heater service",
    ],
  },

  services: {
    heading: "Core Plumbing Services Available Across Orange County",
    subtitle: "Connecting OC homeowners and commercial facilities with licensed C-36 plumbing contractors.",
    items: [
      {
        slug: "drain-cleaning-irvine-ca",
        name: "Drain Cleaning & Rooter Service Orange County",
        badge: "Most Requested",
        image: "/images/drain-cleaning-equipment.jpg",
        shortExplanation:
          "Fast mechanical drain clearing and commercial hydro jetting for clogged kitchen sinks, slow showers, overflowing floor drains, and root-intruded main sewer lines throughout Orange County.",
        commonSymptoms: [
          "Recurring slow drains across multiple fixtures",
          "Gurgling toilets when washing machines drain",
          "Foul sewer odors near floor drains",
        ],
        serviceLink: "/services/drain-cleaning-irvine-ca/",
        isFeatured: true,
      },
      {
        slug: "slab-leak-repair-irvine-ca",
        name: "Slab Leak Repair & Detection Orange County",
        badge: "Non-Invasive",
        image: "/images/slab-leak-cutaway.jpg",
        shortExplanation:
          "Pinpoint under-slab copper pinhole leaks using acoustic sonar and infrared thermal imaging, followed by non-destructive overhead PEX reroutes or surgical spot repairs.",
        commonSymptoms: [
          "Warm spots on tile or hardwood floors",
          "Water meter spinning with all fixtures off",
          "Unexplained spikes in water or gas bills",
        ],
        serviceLink: "/services/slab-leak-repair-irvine-ca/",
        isFeatured: true,
      },
      {
        slug: "leak-detection-irvine-ca",
        name: "Infrared & Hidden Water Leak Detection OC",
        image: "/images/leak-detection-acoustic.jpg",
        shortExplanation:
          "Electronic hidden leak detection behind drywall, under driveways, and beneath concrete slabs without speculative demolition.",
        commonSymptoms: [
          "Damp baseboards or bubbling drywall paint",
          "Hissing sounds inside walls at night",
          "Sudden drop in household water pressure",
        ],
        serviceLink: "/services/leak-detection-irvine-ca/",
      },
      {
        slug: "sewer-line-repair-irvine-ca",
        name: "Sewer Line Repair & Camera Inspection OC",
        image: "/images/sewer-camera-inspection.jpg",
        shortExplanation:
          "High-definition fiber-optic sewer camera inspections, root removal, spot repairs, and no-dig trenchless CIPP pipe lining across Orange County.",
        commonSymptoms: [
          "Sewage backing up into ground-floor tubs",
          "Tree roots invading clay or cast-iron laterals",
          "Pre-escrow homebuyer sewer scoping",
        ],
        serviceLink: "/services/sewer-line-repair-irvine-ca/",
      },
      {
        slug: "water-heater-repair-irvine-ca",
        name: "Water Heater Repair & Replacement OC",
        image: "/images/water-heater-diagnostic.jpg",
        shortExplanation:
          "Same-day diagnostics and replacement for gas, electric, and tankless water heaters—from failing thermocouples and bottom leaks to Title 24 installations.",
        commonSymptoms: [
          "Water heater leaking from bottom seam",
          "No hot water or lukewarm output",
          "Popping or rumbling sediment noise",
        ],
        serviceLink: "/services/water-heater-repair-irvine-ca/",
      },
      {
        slug: "gas-line-services-irvine-ca",
        name: "Orange County Gas & Water Line Repair",
        image: "/images/gas-line-shutoff-valve.jpg",
        shortExplanation:
          "Natural gas leak detection, manometer pressure testing, earthquake shutoff valves, and trenchless main water line replacement with PRV calibration.",
        commonSymptoms: [
          "Mercaptan gas odor or failed pressure test",
          "High street water pressure above 80 PSI",
          "Corroded yard main water supply lines",
        ],
        serviceLink: "/services/gas-line-services-irvine-ca/",
      },
    ],
  },

  problemExplorer: {
    heading: "Orange County Plumbing Diagnostics",
    subtitle: "Identify urgent symptoms and connect with the right Orange County specialist.",
  },

  midPageCTA: {
    eyebrow: "24/7 ORANGE COUNTY PLUMBING DISPATCH",
    heading: "Need a Licensed Orange County Plumber?",
    highlightText: "Direct Telephone Triage • Upfront Estimates",
    description:
      "Call (949) 539-8503 to speak directly with an experienced plumbing specialist for drain cleaning, slab leak repair, sewer camera inspection, or emergency water shutoff guidance anywhere in Orange County.",
    ctaText: `Call ${BUSINESS_PHONE.display}`,
    bulletPoints: [
      "Serving Central, South, and North Orange County",
      "Non-invasive infrared & acoustic leak locating",
      "Same-day emergency dispatch for active leaks & backups",
    ],
  },

  localConcerns: {
    heading: "Top Plumbing Challenges Across Orange County",
    subtitle: "Regional water chemistry, elevation pressure, and aging pipe materials require targeted solutions.",
    items: [
      {
        title: "Sub-Slab Copper Pinhole Leaks in OC Homes",
        description:
          "Homes built between 1965 and 2000 across Irvine, Tustin, Mission Viejo, Fullerton, and Anaheim frequently experience copper pinhole corrosion beneath concrete slabs.",
        causes: "Chloramine water treatment, hard mineral content, soil chemistry, and hot water recirculation erosion.",
        warningSigns: [
          "Warm floor patches on tile, slab, or engineered wood",
          "Continuous water meter movement when taps are off",
          "Musty odors or dampness along baseboards",
        ],
        consequences: "Foundation soil erosion, mold growth, and skyrocketing municipal water bills.",
        whenToCall: "As soon as you notice warm flooring, meter spin, or unexplained water bill increases.",
        relatedServiceSlug: "slab-leak-repair-irvine-ca",
        relatedServiceName: "Slab Leak Repair",
      },
      {
        title: "Tree Root Intrusion & Grease Clogs in Sewer Laterals",
        description:
          "Mature street trees and aging vitrified clay or cast-iron sewer pipes across Orange County lead to severe root dams and recurring drain backups.",
        causes: "Feeder roots entering offset pipe joints combined with hardened kitchen grease and soap scale.",
        warningSigns: [
          "Multiple drains backing up at the same time",
          "Toilets gurgling when the shower or washer runs",
          "Slow-draining sinks returning weeks after snaking",
        ],
        consequences: "Raw sewage backups into ground-floor tubs, showers, and living spaces.",
        whenToCall: "Immediately if more than one fixture backs up or gurgles simultaneously.",
        relatedServiceSlug: "hydro-jetting-irvine-ca",
        relatedServiceName: "Hydro Jetting & Sewer Clearing",
      },
      {
        title: "Excessive Municipal Water Pressure & Failing PRVs",
        description:
          "Foothill reservoirs and gravity-fed distribution zones push street pressures to 90–140 PSI, overwhelming aging Pressure-Reducing Valves.",
        causes: "Internal diaphragm wear in 7–10 year old brass PRVs.",
        warningSigns: [
          "Banging pipes (water hammer) when valves shut off",
          "Hissing toilet fill valves or dripping T&P relief valves",
          "Hose bib pressure reading above 80 PSI",
        ],
        consequences: "Burst washing machine hoses, premature water heater tank failure, and leaking angle stops.",
        whenToCall: "Whenever household water pressure exceeds 75–80 PSI.",
        relatedServiceSlug: "water-line-repair-irvine-ca",
        relatedServiceName: "Water Line & PRV Service",
      },
    ],
  },

  process: {
    badge: "Orange County Dispatch",
    heading: "How Our Orange County Referral Process Works",
    subtitle: "Direct phone triage connecting you with qualified independent C-36 contractors.",
    steps: [
      {
        step: "01",
        title: "Call (949) 539-8503",
        description: "Speak directly with our dispatch line—no chatbots or delayed web queues.",
        highlight: "24/7 Live Answer",
      },
      {
        step: "02",
        title: "Immediate Triage & Shutoff Help",
        description: "Get step-by-step emergency shutoff guidance if water or gas is actively leaking.",
        highlight: "Damage Control",
      },
      {
        step: "03",
        title: "Licensed On-Site Diagnostics",
        description: "An independent Orange County specialist arrives with acoustic, infrared, or camera equipment.",
        highlight: "Pinpoint Accuracy",
      },
      {
        step: "04",
        title: "Upfront Written Estimate",
        description: "Review clear, itemized repair or replacement options before any work begins.",
        highlight: "Transparent Pricing",
      },
    ],
  },

  emergencyGuidance: {
    heading: "Orange County Emergency Plumbing Protocols",
    subtitle: "Immediate actions to protect your property before a technician arrives.",
    urgentSituations: [
      {
        title: "Active Slab Leak or Burst Supply Pipe",
        description: "Pressurized water spraying inside walls or pooling beneath floors can cause rapid structural damage.",
        protocol: "Close the main water shutoff valve (or cold-water inlet above the water heater for hot-line leaks) and call (949) 539-8503.",
        severity: "critical",
      },
      {
        title: "Main Sewer Line Backup",
        description: "Wastewater rising into tubs or showers indicates a blocked main lateral.",
        protocol: "Stop all water usage, dishwashers, and laundry immediately, and request emergency drain/sewer dispatch.",
        severity: "critical",
      },
      {
        title: "Suspected Natural Gas Leak",
        description: "Rotten-egg mercaptan odor or hissing near gas appliances or yard lines.",
        protocol: "Evacuate immediately without flipping electrical switches, call SoCalGas (1-800-427-2200) or 911 from outside, then schedule gas line pressure testing.",
        severity: "critical",
      },
    ],
    shutoffInstructions: {
      locationDescription:
        "Most Orange County homes have a main ball or gate valve near the front hose bib, side yard, or garage wall where the water line enters.",
      steps: [
        "Turn a lever-handle ball valve 90 degrees perpendicular to the pipe (or turn a wheel valve clockwise until snug).",
        "If the leak is isolated to a single sink or toilet, close the chrome angle stop valve on the wall behind it.",
        "For water heater bottom leaks, close the cold-water shutoff valve above the tank and turn off the gas/breaker.",
        "Call (949) 539-8503 for immediate dispatch.",
      ],
      gasWarning:
        "If you smell natural gas, evacuate the building immediately and call 911 or SoCalGas from a safe distance outside.",
    },
  },

  pricingFactors: {
    heading: "Orange County Plumbing Cost Factors",
    subtitle: "Key variables that determine repair and replacement estimates across OC.",
    factors: [
      {
        title: "Diagnostic Complexity & Access",
        description: "Standard drain snaking differs from fiber-optic sewer camera scoping, hydro jetting, or infrared slab leak locating.",
        impact: "Upfront diagnostic pricing is confirmed before invasive work.",
      },
      {
        title: "Repair vs. Reroute or Trenchless Rehabilitation",
        description: "Choosing an overhead PEX-a reroute or trenchless CIPP sewer liner avoids concrete demolition and landscape restoration.",
        impact: "Saves thousands in secondary flooring and hardscape repairs.",
      },
      {
        title: "Municipal Permits & Code Compliance",
        description: "Water heater replacements, repipes, and gas line work require California Title 24 compliance and city inspections.",
        impact: "Ensures safe, permitted work that protects home insurance and resale value.",
      },
    ],
    pricingNote: "Independent contractors provide written, itemized estimates before starting work.",
  },

  whyChooseUs: {
    heading: "Why Orange County Property Owners Use Spectrum Plumbing Irvine",
    subtitle: "Built for fast dispatch, technical accuracy, and local Orange County expertise.",
    benefits: [
      {
        title: "Orange County-Wide Coverage",
        description: "Connecting homeowners and businesses from Irvine and Tustin to Newport Beach, Anaheim, Fullerton, and South OC.",
        highlight: "Regional Network",
      },
      {
        title: "Non-Invasive Diagnostic Tech",
        description: "Infrared thermal cameras, acoustic ground sonar, and HD sewer scopes locate issues without guesswork.",
        highlight: "Zero Guesswork",
      },
      {
        title: "Residential & Commercial Scope",
        description: "From single-family slab leaks and toilet/garbage disposal installs to commercial backflow testing and sump pumps.",
        highlight: "Full-Service",
      },
      {
        title: "24/7 Direct Phone Dispatch",
        description: "Call (949) 539-8503 day or night for immediate triage and contractor connection.",
        highlight: "Always Available",
      },
    ],
  },

  coverage: {
    heading: "Orange County Cities & Communities Served",
    description: "Coordinating licensed plumbing, drain, sewer, and leak detection services across Orange County.",
    subAreas: [
      "Irvine (All Villages)",
      "Tustin & North Tustin",
      "Costa Mesa & Newport Beach",
      "Lake Forest & Foothill Ranch",
      "Mission Viejo & Laguna Niguel",
      "Santa Ana & Orange",
      "Anaheim & Garden Grove",
      "Fullerton & Yorba Linda",
    ],
    landmarkBoundaries:
      "Covering Central, Coastal, South, and North Orange County along the I-5, I-405, SR-55, SR-73, and SR-241 corridors.",
    zipCodesServed: ["92602–92620", "92626–92630", "92656–92688", "92780", "92801–92865"],
  },

  nearbyLocationSlugs: ["woodbridge", "westpark", "turtle-rock", "great-park"],
  relatedArticleSlugs: [
    "signs-of-a-slab-leak",
    "repipe-cost-orange-county",
    "why-drains-keep-clogging",
  ],

  faqs: [
    {
      id: "oc-faq-1",
      question: "Do you dispatch plumbers outside Irvine to the rest of Orange County?",
      answer:
        "Yes. While our primary hub is in Irvine, we connect homeowners, HOAs, and commercial properties across Orange County—including Tustin, Costa Mesa, Newport Beach, Lake Forest, Mission Viejo, Santa Ana, Anaheim, and Fullerton—with independent C-36 plumbing contractors.",
    },
    {
      id: "oc-faq-2",
      question: "What is the best way to fix a slab leak in an Orange County home?",
      answer:
        "After pinpointing the leak non-invasively with acoustic and infrared thermal equipment, most Orange County homeowners choose an overhead PEX-a reroute. It permanently bypasses the corroded under-slab copper line without jackhammering through tile or hardwood.",
    },
    {
      id: "oc-faq-3",
      question: "Should I use hydro jetting or drain snaking for clogged drains in Orange County?",
      answer:
        "Motorized snaking quickly punches through localized hair or paper clogs, while 3,500–4,000 PSI hydro jetting scours away years of hard-water soap scale, kitchen grease, and tree roots from the full pipe diameter.",
    },
    {
      id: "oc-faq-4",
      question: "Are commercial backflow testing and sump pump services available in OC?",
      answer:
        "Yes. We connect commercial facilities and residential properties with certified testers for annual backflow prevention inspections as well as sump pump repair and battery-backup installation.",
    },
  ],

  finalCTA: {
    eyebrow: "24/7 ORANGE COUNTY PLUMBING DISPATCH",
    heading: "Connect With an Orange County Plumber Now",
    highlightText: "Drain Cleaning • Slab Leaks • Sewer & Water Lines",
    description:
      "Call (949) 539-8503 for immediate telephone triage and dispatch anywhere in Irvine and Orange County.",
    ctaText: `Call ${BUSINESS_PHONE.display}`,
  },
};
