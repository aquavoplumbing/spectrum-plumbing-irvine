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
    question: "How do I find a reliable, licensed plumber near me in Irvine, CA?",
    answer:
      "When you need a dependable plumber in Irvine or Orange County, calling (949) 539-8503 connects you directly with independent, CSLB-licensed plumbing contractors. Describe your plumbing symptoms—such as a leaking pipe, slab leak warm spot, clogged drain, fixture installation, or water heater malfunction—to get matched with local pros familiar with Irvine Ranch Water District (IRWD) codes and HOA rules without waiting on automated phone trees.",
    serviceLink: {
      text: "View all Irvine plumbing services",
      href: "/services/",
    },
  },
  {
    id: "faq-emergency-response-time",
    question: "How quickly can an emergency plumber be dispatched in Irvine?",
    answer:
      "Arrival times vary based on contractor availability, call volume, and traffic across Irvine villages such as Woodbridge, Northwood, Turtle Rock, Westpark, and Great Park. Calling (949) 539-8503 starts 24/7 live triage for burst pipes, sewer backups, gas odors, or active slab leaks so a specialist can confirm the earliest dispatch window and guide you through main water shutoff steps immediately.",
    serviceLink: {
      text: "24/7 Emergency plumbing details",
      href: "/services/emergency-plumbing-irvine-ca/",
    },
  },
  {
    id: "faq-same-day-service",
    question: "Can I schedule same-day residential or commercial plumbing service in Irvine?",
    answer:
      "Yes. Same-day plumbing repair, diagnostics, and routine installations are frequently available across Irvine for urgent issues like water heater failures, leaking toilets, clogged sinks, garbage disposals, and drain backups. Calling earlier in the day helps secure earlier dispatch priority with independent contractors operating stocked service vehicles across Irvine and nearby Orange County neighborhoods.",
    serviceLink: {
      text: "Explore same-day plumbing services",
      href: "/services/general-plumbing-irvine-ca/",
    },
  },
  {
    id: "faq-repair-costs",
    question: "How much does a plumber cost in Irvine, and how are plumbing repair prices estimated?",
    answer:
      "Plumbing repair and installation costs depend on diagnostic complexity, required replacement parts, pipe accessibility (for example, exposed shutoff valves vs. concrete slab lines), specialized tools such as hydro jetters or acoustic sensors, and regular vs. after-hours emergency timing. Independent contractors typically present clear flat-rate project quotes or hourly time-and-materials estimates before beginning work. Call (949) 539-8503 to discuss your issue and request estimate details directly.",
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
    question: "Are your connected plumbers licensed, insured, and familiar with Irvine HOAs?",
    answer:
      "Yes. Homeowners and property managers are connected exclusively with independent, CSLB-licensed plumbing contractors carrying general liability insurance and applicable coverage. Participating local technicians understand Irvine HOA architectural and soundproofing guidelines for multi-family condos and master-planned villages like Woodbridge, Westpark, and Woodbury.",
  },
  {
    id: "faq-plumbing-maintenance-inspection",
    question: "Do Irvine plumbing companies handle commercial plumbing, inspections, and new installations?",
    answer:
      "Yes. In addition to urgent plumbing repair, participating Orange County plumbing contractors provide preventive plumbing maintenance, pressure regulator (PRV) inspections, fixture and appliance installations, whole-home repiping, and light commercial plumbing support for offices, retail suites, and HOA properties across Irvine.",
    serviceLink: {
      text: "Explore commercial plumbing solutions",
      href: "/services/commercial-plumbing-irvine-ca/",
    },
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
