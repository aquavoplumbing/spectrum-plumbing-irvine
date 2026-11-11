export interface NavItem {
  title: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Services",
    href: "/services/",
    children: [
      {
        title: "All Plumbing Services",
        href: "/services/",
        description: "Explore all 23 specialized residential and commercial plumbing capabilities.",
      },
      {
        title: "Emergency Plumbing",
        href: "/services/emergency-plumbing-irvine-ca/",
        description: "Prompt phone connection for urgent residential plumbing issues in Irvine.",
      },
      {
        title: "Clogged Drain Repair",
        href: "/services/clogged-drain-repair-irvine-ca/",
        description: "Fast mechanical snaking and clearing for backed-up sinks, showers, and toilets.",
      },
      {
        title: "Drain Cleaning & Rooter",
        href: "/services/drain-cleaning-irvine-ca/",
        description: "Motorized rooter cabling, mainline cleanout clearing, and camera diagnostics.",
      },
      {
        title: "Water Heater Repair",
        href: "/services/water-heater-repair-irvine-ca/",
        description: "Diagnosis and service for conventional tank water heater issues.",
      },
      {
        title: "Water Heater Replacement",
        href: "/services/water-heater-replacement-irvine-ca/",
        description: "Code-compliant SCAQMD Ultra-Low NOx tank and high-efficiency replacements.",
      },
      {
        title: "Tankless Water Heaters",
        href: "/services/tankless-water-heaters-irvine-ca/",
        description: "Maintenance, flushing, and repair for on-demand hot water systems.",
      },
      {
        title: "Leak Detection",
        href: "/services/leak-detection-irvine-ca/",
        description: "Non-destructive acoustic and thermal leak locating techniques.",
      },
      {
        title: "Slab Leak Repair",
        href: "/services/slab-leak-repair-irvine-ca/",
        description: "Specialized assistance for foundation and under-slab copper pipe leaks.",
      },
      {
        title: "Whole-Home Copper Repiping",
        href: "/services/whole-home-copper-repiping-irvine-ca/",
        description: "Complete Type L copper overhead reroutes and slab leak pipe replacements.",
      },
      {
        title: "Sewer Line Repair",
        href: "/services/sewer-line-repair-irvine-ca/",
        description: "Camera inspection and rehabilitation for mainline sewer concerns.",
      },
      {
        title: "Trenchless Sewer Repair",
        href: "/services/trenchless-sewer-repair-irvine-ca/",
        description: "No-dig CIPP epoxy relining and hydraulic pipe bursting with zero lawn trenches.",
      },
      {
        title: "Kitchen & Bathroom Remodel",
        href: "/services/kitchen-and-bathroom-remodel-irvine-ca/",
        description: "Precision plumbing rough-ins, valve installations, and fixture relocations.",
      },
      {
        title: "Hydro Jetting",
        href: "/services/hydro-jetting-irvine-ca/",
        description: "High-pressure water jetting to clear heavy grease and buildup.",
      },
      {
        title: "Water Softener Installation",
        href: "/services/water-softener-installation-irvine-ca/",
        description: "Whole-home hard water softening and filtration systems for IRWD water.",
      },
      {
        title: "Backflow Testing & Prevention",
        href: "/services/backflow-testing-irvine-ca/",
        description: "Certified cross-connection testing and annual IRWD compliance reporting.",
      },
      {
        title: "Sump Pump Repair & Installation",
        href: "/services/sump-pump-repair-irvine-ca/",
        description: "Subterranean drainage, basement flood defense, and battery backups.",
      },
      {
        title: "Commercial Plumbing",
        href: "/services/commercial-plumbing-irvine-ca/",
        description: "Facility plumbing, backflow testing, and commercial drain maintenance.",
      },
    ],
  },
  {
    title: "Service Areas",
    href: "/service-areas/",
    children: [
      { title: "All Irvine Service Areas", href: "/service-areas/" },
      { title: "Woodbridge", href: "/service-areas/woodbridge/" },
      { title: "Turtle Rock", href: "/service-areas/turtle-rock/" },
      { title: "Northwood", href: "/service-areas/northwood/" },
      { title: "Westpark", href: "/service-areas/westpark/" },
      { title: "University Park", href: "/service-areas/university-park/" },
      { title: "Portola Springs", href: "/service-areas/portola-springs/" },
      { title: "Great Park", href: "/service-areas/great-park/" },
      { title: "Orchard Hills", href: "/service-areas/orchard-hills/" },
      { title: "Quail Hill", href: "/service-areas/quail-hill/" },
      { title: "Cypress Village", href: "/service-areas/cypress-village/" },
    ],
  },
  {
    title: "How It Works",
    href: "/how-it-works/",
  },
  {
    title: "About",
    href: "/about/",
  },
  {
    title: "Guides",
    href: "/blog/",
  },
  {
    title: "FAQ",
    href: "/faq/",
  },
  {
    title: "Contact",
    href: "/contact/",
  },
];
