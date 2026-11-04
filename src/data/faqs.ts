export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  serviceLink?: {
    text: string;
    href: string;
  };
}

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-find-plumber",
    question: "How can I find a plumber in Irvine, CA?",
    answer:
      "When facing a plumbing issue in Irvine, calling (949) 539-8503 directly connects you with local plumbing support. Simply describe the symptoms you are experiencing, such as a clogged drain, water heater failure, or leaking pipe. A representative will discuss your situation and connect you with available service options suited to your neighborhood and property type.",
    serviceLink: {
      text: "View available plumbing services",
      href: "#services",
    },
  },
  {
    id: "faq-pipe-leaking",
    question: "What should I do if a pipe starts leaking in my home?",
    answer:
      "First, prioritize personal safety and property protection. If the leak is isolated to a sink, toilet, or appliance, locate the fixture angle stop shutoff valve and turn it clockwise until water stops flowing. If the leak is inside a wall or cannot be stopped locally, shut off your home's main water supply valve (commonly situated near the front hose bib or in the garage). Once the flow is stopped, call (949) 539-8503 to arrange professional leak detection and pipe repair.",
    serviceLink: {
      text: "Learn more about leak detection",
      href: "#services-leak",
    },
  },
  {
    id: "faq-repeated-clogs",
    question: "What causes household drains to clog repeatedly?",
    answer:
      "Recurring clogs typically indicate that the obstruction is deeper within the drainage line rather than at the fixture trap. In kitchen sinks, cooking oils, hardened animal fats, and soap scum accumulate along pipe walls. In bathrooms, hair combines with grooming products. Furthermore, older cast iron or clay pipes can develop scale or root intrusions that catch passing debris. A professional motorized snake or hydro jetting service thoroughly removes built-up deposits rather than temporarily poking a hole through the obstruction.",
    serviceLink: {
      text: "Explore drain cleaning solutions",
      href: "#services-drain",
    },
  },
  {
    id: "faq-water-heater-timing",
    question: "When should I call about a water heater problem?",
    answer:
      "You should contact a plumbing professional at the first sign of irregular operation. Warning signs include water taking excessively long to heat, hot water running out much faster than usual, visible rust or mineral deposits around the tank base, or popping sounds during heating cycles. Addressing these symptoms early can often save the unit through component replacement (such as a heating element or thermocouple) before catastrophic tank rupture occurs.",
    serviceLink: {
      text: "Explore water heater repair services",
      href: "#services-water-heater",
    },
  },
  {
    id: "faq-slab-leak-signs",
    question: "What are common signs of a slab leak?",
    answer:
      "Slab leaks occur when pressurized copper pipes running underneath a concrete foundation fail. Common indicators include hot spots under flooring, the sound of rushing water when all faucets are off, damp baseboards or unexplained moisture on carpets, and an unexpected increase in your monthly water bill. Because slab leaks can compromise foundation stability if left unresolved, prompt electronic leak detection is recommended.",
    serviceLink: {
      text: "Read about slab leak diagnosis",
      href: "#services-slab",
    },
  },
  {
    id: "faq-repair-costs",
    question: "What factors affect the cost of plumbing repairs in Irvine?",
    answer:
      "Plumbing repair costs depend on several technical variables: the specific nature of the problem, accessibility of the affected piping (e.g., exposed under a vanity vs. buried beneath a concrete slab), the materials required (such as Type L copper, PEX, or ABS fittings), and the time required for comprehensive diagnosis and testing. Calling (949) 539-8503 allows you to describe your situation and discuss realistic pricing factors before scheduling service.",
  },
  {
    id: "faq-sewer-line",
    question: "How do I know if my sewer line needs attention?",
    answer:
      "A compromised mainline sewer lateral often reveals itself through multiple fixture backups. For example, if flushing your upstairs toilet causes the downstairs bathtub to gurgle or back up with water, your primary sewer line is likely blocked. Other signs include persistent sewage odors around exterior cleanouts and soggy or overly green patches on your lawn. High-definition video camera inspections allow specialists to locate tree roots, misaligned joints, or pipe belly dips accurately.",
    serviceLink: {
      text: "Learn about sewer line inspections",
      href: "#services-sewer",
    },
  },
  {
    id: "faq-info-ready",
    question: "What information should I have ready before calling?",
    answer:
      "To ensure an efficient and helpful conversation, have a few key details ready: the specific symptoms you have observed (drips, gurgling, odors, lack of hot water), which fixtures or rooms are affected, whether you have shut off the water supply, and your general neighborhood in Irvine. If you know the approximate age of your water heater or home, that context is also very useful.",
  },
  {
    id: "faq-water-damage",
    question: "Can plumbing issues cause structural or mold damage?",
    answer:
      "Yes. Even minor continuous pinhole leaks or slow drain seepages can saturate subflooring, drywall, and structural studs over time. In warm Southern California climates, damp enclosed spaces can foster mold growth within 24 to 48 hours. Quick mitigation, identifying the leak source, and shutting off water are crucial to minimizing repair expenses.",
  },
  {
    id: "faq-coverage-areas",
    question: "Which Irvine neighborhoods are covered?",
    answer:
      "Assistance is available for residential communities across Irvine, including Woodbridge, Turtle Rock, Northwood, Westpark, University Park, Portola Springs, Great Park, Orchard Hills, Quail Hill, and Cypress Village. Call (949) 539-8503 to verify current technician availability for your specific location.",
    serviceLink: {
      text: "View Irvine neighborhood coverage",
      href: "#service-areas",
    },
  },
];

export interface CategorizedFAQ {
  category: string;
  categorySlug: string;
  iconName: string;
  items: {
    question: string;
    answer: string;
    serviceLink?: {
      title: string;
      href: string;
    };
  }[];
}

export const FAQ_CATEGORIES: CategorizedFAQ[] = [
  {
    category: "General Plumbing",
    categorySlug: "general",
    iconName: "HelpCircle",
    items: [
      {
        question: "How does Spectrum Plumbing Irvine help homeowners?",
        answer:
          "Spectrum Plumbing Irvine provides educational diagnostics, maintenance guides, and direct phone connections to experienced, independent plumbing professionals who service residential and commercial properties across Irvine, CA.",
      },
      {
        question: "Does Spectrum Plumbing Irvine directly employ plumbers?",
        answer:
          "No. Spectrum Plumbing Irvine is an informational and referral platform connecting property owners with independent, licensed trade contractors across Orange County. All physical diagnostics, repairs, warranties, and pricing agreements are handled directly between you and the servicing contractor.",
      },
      {
        question: "Are forms required before I can speak with someone?",
        answer:
          "No forms are required. You can simply call (949) 539-8503 directly to describe your symptoms and discuss available service options with a live representative.",
      },
    ],
  },
  {
    category: "Emergency Plumbing",
    categorySlug: "emergency",
    iconName: "ShieldAlert",
    items: [
      {
        question: "What should I do immediately during an active water pipe burst?",
        answer:
          "Immediately locate your home's main water shutoff valve—typically located on the exterior front wall near a hose bib, in your garage near the water heater, or at the municipal water meter box near the curb. Turn the handle perpendicular to the pipe (or clockwise for gate valves) to stop water flow. Then call (949) 539-8503 for rapid emergency assistance.",
        serviceLink: {
          title: "Read Emergency Plumbing Guide",
          href: "/services/emergency-plumbing-irvine-ca/",
        },
      },
      {
        question: "How quickly can an emergency technician arrive in Irvine?",
        answer:
          "Arrival times depend on current technician availability and traffic conditions in Orange County. Calling (949) 539-8503 enables immediate dispatch triage to match you with the closest available contractor.",
      },
      {
        question: "What qualifies as an urgent plumbing emergency?",
        answer:
          "Active high-pressure water leaks threatening drywall or flooring, sewage backflow into tubs and sinks, complete loss of water supply, and active gas line odors constitute urgent emergencies requiring immediate response.",
      },
    ],
  },
  {
    category: "Drain & Sewer",
    categorySlug: "drain-sewer",
    iconName: "Droplets",
    items: [
      {
        question: "Why do my household drains keep clogging repeatedly?",
        answer:
          "Recurring clogs usually indicate that grease, soap scum, or mineral scale has accumulated along the interior pipe wall, or that tree roots have invaded your main sewer lateral underground. While chemical cleaners or simple plungers might puncture a small opening, professional motorized snaking or hydro jetting removes the entire obstruction.",
        serviceLink: {
          title: "Explore Drain Cleaning Services",
          href: "/services/drain-cleaning-irvine-ca/",
        },
      },
      {
        question: "What is the difference between drain snaking and hydro jetting?",
        answer:
          "Snaking uses a flexible steel cable with a cutting blade to bore through solid obstructions like roots or hair clogs. Hydro jetting uses ultra-high pressure water (up to 4,000 PSI) with forward and reverse jets to thoroughly scrub accumulated sludge, grease, and mineral scale off pipe walls.",
        serviceLink: {
          title: "Learn About Hydro Jetting",
          href: "/services/hydro-jetting-irvine-ca/",
        },
      },
      {
        question: "How does a video camera sewer inspection work?",
        answer:
          "A high-definition waterproof fiber-optic camera attached to a flexible rod is fed through a cleanout into your building sewer line. Real-time footage reveals root intrusion, pipe fractures, bellies, or joint offsets without excavating your yard.",
        serviceLink: {
          title: "Sewer Line Repair & Diagnostics",
          href: "/services/sewer-line-repair-irvine-ca/",
        },
      },
    ],
  },
  {
    category: "Water Heaters",
    categorySlug: "water-heaters",
    iconName: "Flame",
    items: [
      {
        question: "How long do conventional water heaters last in Irvine?",
        answer:
          "In Irvine, standard storage tank water heaters generally last between 8 to 12 years. Irvine’s moderate-to-hard mineral water accelerates sediment buildup at the base of the tank, which can cause premature tank corrosion without periodic annual flushing.",
        serviceLink: {
          title: "Water Heater Repair Information",
          href: "/services/water-heater-repair-irvine-ca/",
        },
      },
      {
        question: "What causes a water heater to make rumbling or popping sounds?",
        answer:
          "Popping or rumbling sounds are caused by hardened mineral scale trapping water at the bottom of the tank. As the burner heats the metal, trapped water boils violently beneath the sediment layer, creating mini steam explosions. Flushing the tank often relieves this issue.",
      },
      {
        question: "Is switching to a tankless water heater worth it in Irvine homes?",
        answer:
          "Tankless water heaters provide continuous on-demand hot water, take up virtually no floor space, and boast longer lifespans (15 to 20+ years). However, they require adequate gas line sizing, dedicated venting, and annual descaling flushes to combat mineral scaling.",
        serviceLink: {
          title: "Tankless Water Heater Services",
          href: "/services/tankless-water-heaters-irvine-ca/",
        },
      },
    ],
  },
  {
    category: "Leak Detection",
    categorySlug: "leak-detection",
    iconName: "SearchCode",
    items: [
      {
        question: "What are the telltale symptoms of an under-slab water leak?",
        answer:
          "Key signs include unexplained hot spots on carpet or tile flooring, the sound of running water when all fixtures are turned off, damp or warped baseboards, sudden drops in water pressure, and unexpected spikes on your municipal Irvine Ranch Water District (IRWD) bill.",
        serviceLink: {
          title: "Slab Leak Diagnosis & Repair",
          href: "/services/slab-leak-repair-irvine-ca/",
        },
      },
      {
        question: "How do technicians pinpoint hidden leaks without tearing up floors?",
        answer:
          "Specialists utilize non-destructive diagnostic tools including acoustic listening devices that detect high-frequency pipe hiss, thermal imaging cameras that reveal temperature signatures under concrete, and helium or nitrogen tracer gas testing.",
        serviceLink: {
          title: "Electronic Leak Detection Services",
          href: "/services/leak-detection-irvine-ca/",
        },
      },
    ],
  },
  {
    category: "Pricing & Estimates",
    categorySlug: "pricing",
    iconName: "DollarSign",
    items: [
      {
        question: "Can I receive an exact quote over the phone?",
        answer:
          "Because plumbing problems can stem from multiple unseen root causes (for instance, a running toilet could be a simple flapper or high incoming household pressure requiring a pressure regulator replacement), reputable contractors require an on-site physical inspection before providing a binding quote.",
      },
      {
        question: "Are diagnostic fees applied toward the total repair cost?",
        answer:
          "Many independent plumbing contractors apply their initial assessment or trip fee toward the final repair invoice if you choose to proceed with their proposed service. You can confirm these terms during your initial call.",
      },
    ],
  },
  {
    category: "Service Areas & Coverage",
    categorySlug: "areas",
    iconName: "MapPin",
    items: [
      {
        question: "Which Irvine villages and neighborhoods are covered?",
        answer:
          "Coverage includes all major Irvine master-planned communities: Woodbridge, Turtle Rock, Northwood, Westpark, University Park, Portola Springs, Great Park, Orchard Hills, Quail Hill, and Cypress Village, as well as surrounding Orange County regions.",
        serviceLink: {
          title: "Browse All Irvine Service Areas",
          href: "/service-areas/",
        },
      },
      {
        question: "Do technicians comply with Irvine Homeowner Association (HOA) rules?",
        answer:
          "Yes. Independent contractors in our network routinely work in Irvine HOA-governed communities and are familiar with community parking regulations, architectural guidelines, and permitted working hours.",
      },
    ],
  },
  {
    category: "Contact & Phone Inquiries",
    categorySlug: "contact",
    iconName: "Headphones",
    items: [
      {
        question: "What is the best way to request plumbing help?",
        answer:
          "Calling (949) 539-8503 directly is always the fastest and most reliable method. Phone calls are answered by representatives who evaluate your issue and connect you directly with an available contractor.",
      },
      {
        question: "What hours is the phone line available?",
        answer:
          "Our phone line is staffed for rapid inquiry intake. When you call (949) 539-8503, your inquiry is reviewed and routed according to contractor availability.",
      },
    ],
  },
];
