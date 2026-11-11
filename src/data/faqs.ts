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
    question: "How do I find a reliable, licensed plumber in Irvine, CA?",
    answer:
      "When facing a plumbing issue in Irvine, calling (949) 539-8503 directly connects you with experienced local plumbing contractors. Simply describe the symptoms you are experiencing—such as a leaking pipe, slab leak warm spot, clogged drain, or water heater failure. Our telephone triage matches you immediately with qualified independent plumbers familiar with Irvine Ranch Water District (IRWD) plumbing codes and local HOA architectural requirements, eliminating automated phone trees and lengthy delays.",
    serviceLink: {
      text: "View all Irvine plumbing services",
      href: "#services",
    },
  },
  {
    id: "faq-emergency-response-time",
    question: "How quickly can an emergency plumber arrive at my Irvine home?",
    answer:
      "For urgent plumbing emergencies—including active pressurized pipe bursts, sewer backups, gas odor warnings, or rapid under-slab leaks—local Irvine technicians can typically be dispatched within 15 to 45 minutes across Irvine villages including Woodbridge, Northwood, Turtle Rock, Westpark, and Great Park. Calling (949) 539-8503 initiates live 24/7 emergency dispatch, allowing a specialist to walk you through immediate water shutoff steps while a plumber is en route.",
    serviceLink: {
      text: "24/7 Emergency plumbing details",
      href: "/services/emergency-plumbing-irvine-ca/",
    },
  },
  {
    id: "faq-same-day-service",
    question: "Can I get same-day plumbing service or repair in Irvine, CA?",
    answer:
      "Yes. Same-day plumbing repairs are readily available throughout Irvine for time-sensitive issues such as failed water heaters, running toilets, clogged kitchen sinks, garbage disposals, and minor drain blockages. Calling early in the morning guarantees priority scheduling for same-day diagnostics and repair. Independent contractors carry fully stocked service trucks equipped with commercial snaking gear, replacement valves, pressure regulators, and fittings.",
    serviceLink: {
      text: "Schedule same-day plumbing repair",
      href: "#services",
    },
  },
  {
    id: "faq-repair-costs",
    question: "How much does a plumber cost per hour in Irvine, and how are repairs priced?",
    answer:
      "In Irvine and Orange County, professional plumbing rates typically range from $95 to $195 per hour depending on job complexity, emergency timing, and specialized machinery required (such as hydro jetters or acoustic ground microphones). Many standard services—such as drain clearing, water heater replacement, and pressure regulator valve (PRV) swaps—are quoted on transparent flat-rate pricing upfront before work begins. Calling (949) 539-8503 lets you discuss symptoms and receive realistic price estimates with zero obligations.",
  },
  {
    id: "faq-slab-leak-signs",
    question: "What are the early warning signs of an under-slab water leak in Irvine?",
    answer:
      "Because most Irvine homes are constructed on concrete post-tension slab foundations with buried copper piping, slab leaks are a common regional problem. Key warning signs include unexplained hot spots on carpet or tile flooring, the sound of running water when all taps are closed, spinning flow indicators on your IRWD water meter, damp baseboards, and a spike on your monthly water bill. Calling (949) 539-8503 arranges non-invasive electronic acoustic leak detection and infrared thermal imaging to pinpoint the exact failure point without exploratory slab trenching.",
    serviceLink: {
      text: "Read about slab leak diagnosis & repair",
      href: "/services/slab-leak-repair-irvine-ca/",
    },
  },
  {
    id: "faq-water-heater-timing",
    question: "When should I repair vs replace a leaking or noisy water heater?",
    answer:
      "If your tank water heater is under 8 years old and experiencing a faulty thermocouple, burner assembly, or failed heating element, targeted repairs are cost-effective. However, if the tank is between 8 to 12 years old, actively weeping water from the bottom seam, or producing loud rumbling sounds from heavy calcium carbonate sediment accumulation (common under Irvine's 15–22 GPG water hardness), replacement is the safest, most economical choice. Technicians can replace failed units with high-efficiency Bradford White/Rheem tanks or modern Navien/Rinnai tankless systems.",
    serviceLink: {
      text: "Explore water heater replacement services",
      href: "/services/water-heater-replacement-irvine-ca/",
    },
  },
  {
    id: "faq-repeated-clogs",
    question: "Why do household drains and sewer lines back up repeatedly?",
    answer:
      "Recurring drain blockages usually indicate an obstruction deep within the secondary branch lines or primary sewer lateral rather than a simple fixture trap clog. In Irvine homes, common culprits include solidified fats, oils, and grease (FOG), hardened calcium scale, and invasive tree roots in older clay or cast iron sewer mains. Rather than chemical store-bought drain cleaners that corrode copper and cast iron, professional hydro jetting scours pipe walls clean using 3,000–4,000 PSI high-velocity water, restoring full internal pipe diameter.",
    serviceLink: {
      text: "Explore drain cleaning & hydro jetting",
      href: "/services/hydro-jetting-irvine-ca/",
    },
  },
  {
    id: "faq-emergency-shutoff-steps",
    question: "What should I do during an urgent plumbing emergency before the plumber arrives?",
    answer:
      "Immediate action prevents extensive drywall and flooring water damage: 1) Locate your main water shutoff valve—usually located in the garage, on an exterior front wall near a hose bib, or inside the sidewalk meter box—and turn the handle clockwise or perpendicular to the pipe. 2) Open outdoor hose faucets and lower-level cold taps to relieve remaining line pressure. 3) If the leak is near electrical outlets or your water heater, turn off the corresponding breaker or gas control valve. 4) Call (949) 539-8503 immediately for priority emergency plumbing dispatch.",
    serviceLink: {
      text: "Emergency response protocols",
      href: "/services/emergency-plumbing-irvine-ca/",
    },
  },
  {
    id: "faq-licensed-hoa",
    question: "Are your affiliated plumbers licensed, insured, and experienced with Irvine HOAs?",
    answer:
      "Yes. We connect homeowners exclusively with thoroughly verified, independent CSLB-licensed plumbing contractors holding full general liability insurance and workers' compensation coverage. Participating technicians possess decades of hands-on experience navigating Irvine's unique HOA architectural regulations (including soundproofing requirements for multi-family condo complexes and approved exterior penetrations in master-planned villages like Woodbridge, Westpark, and Woodbury).",
  },
  {
    id: "faq-coverage-areas",
    question: "Which Irvine neighborhoods and villages are covered for direct dispatch?",
    answer:
      "Comprehensive plumbing coverage spans all Irvine villages and zip codes: Woodbridge (92604, 92614), Northwood (92620), Turtle Rock (92603, 92612), Westpark (92606, 92614), University Park (92612), Portola Springs (92618), Great Park (92618), Orchard Hills (92602), Quail Hill (92603), Cypress Village (92618), Woodbury (92620), and Oak Creek (92618). Call (949) 539-8503 for immediate technician availability in your neighborhood.",
    serviceLink: {
      text: "View all Irvine service areas",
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
