import { BlogPost } from "@/types/blog";
import { BUSINESS_INFO } from "@/config/business";

export const infraredThermalLeakDetectionPost: BlogPost = {
  slug: "infrared-thermal-leak-detection-guide",
  title: "Infrared Leak Detection Explained: How Thermal Imaging Finds Hidden Water Leaks",
  description:
    "Learn how non-invasive infrared leak detection uses FLIR thermal imaging cameras to locate hidden slab leaks, wall pipe pinholes, and ceiling moisture in Irvine & Orange County without demolition.",
  category: "Leak Detection",
  primaryKeyword: "infrared leak detection near me",
  secondaryKeywords: [
    "infrared water leak detection near me",
    "infrared leak detection company near me",
    "infrared leak detection service near me",
    "thermal imaging leak detection irvine",
  ],
  publishedAt: "2026-12-13T09:00:00Z",
  updatedAt: "2026-12-13T09:00:00Z",
  author: {
    name: "Spectrum Editorial Trade Team",
    role: "Senior Plumbing Content & Technical Research Group",
    bio: "Our technical editorial team consults licensed California plumbing contractors, municipal utility reports, and standard code manuals to publish accurate, transparent diagnostic guides for Orange County property owners.",
    profileUrl: "/authors/spectrum-editorial-team/",
    avatar: "/images/hero-pipes-3d.jpg",
  },
  reviewer: {
    name: "Independent Trade Review Board",
    credentials: "Reviewed against Uniform Plumbing Code (UPC) & Non-Destructive Testing Standards",
    reviewedAt: "2026-12-13",
  },
  featuredImage: {
    src: "/images/slab-leak-inspection.jpg",
    alt: "Technician using a FLIR infrared thermal imaging camera to detect a hidden hot water slab leak in Irvine",
    caption:
      "Infrared thermal cameras detect minute surface temperature differences caused by escaping hot water or evaporative cooling behind drywall and beneath concrete slabs.",
    width: 1200,
    height: 675,
  },
  readingTime: 7,
  quickAnswer: {
    heading: "How Infrared Leak Detection Works",
    text: "Infrared leak detection uses high-sensitivity thermal imaging cameras (such as FLIR radiometers) to measure surface temperature variations as small as 0.05°C. Because escaping hot water warms surrounding concrete, tile, or drywall—and evaporating cold water cools wet framing—technicians can visualize hidden plumbing leaks in real time without cutting exploratory holes.",
    highlight:
      "For best accuracy, infrared thermal imaging is paired with acoustic ground microphones and digital pressure decay testing to pinpoint pressurized leaks within inches.",
  },
  relatedServiceSlugs: [
    "leak-detection-irvine-ca",
    "slab-leak-repair-irvine-ca",
    "pipe-repair-and-repiping-irvine-ca",
    "emergency-plumbing-irvine-ca",
  ],
  relatedArticleSlugs: [
    "signs-of-a-slab-leak",
    "copper-pinhole-leaks-irvine-repipe",
    "water-hammer-banging-pipes-causes-fix",
  ],
  references: [
    {
      title: "Infrared Thermography for Building Diagnostics",
      publisher: "Infrared Training Center (ITC)",
      url: "https://www.infraredtraining.com",
      accessDate: "December 2026",
    },
  ],
  seo: {
    title: "Infrared Leak Detection Guide | Thermal Water Leak Locating",
    description:
      "Searching for infrared leak detection near you? Discover how FLIR thermal cameras locate hidden slab, wall, and ceiling water leaks in Irvine & Orange County without guesswork.",
    canonical: `${BUSINESS_INFO.domain}/blog/infrared-thermal-leak-detection-guide/`,
    ogImage: "/images/slab-leak-inspection.jpg",
    keywords: [
      "infrared leak detection near me",
      "infrared water leak detection near me",
      "infrared leak detection company near me",
      "infrared leak detection service near me",
      "thermal imaging water leak detection",
    ],
  },
  published: true,
  sections: [
    {
      id: "what-infrared-cameras-see",
      title: "What Infrared Thermal Cameras Actually Detect",
      badge: "Non-Invasive Science",
      paragraphs: [
        "Infrared cameras do not 'see through' solid concrete or drywall like X-rays. Instead, they measure long-wave infrared radiation emitted from the surface of your floor, wall, or ceiling. When a pressurized hot-water copper line leaks beneath a concrete slab in Woodbridge or Turtle Rock, heat conducts upward into the tile or wood—creating a distinct thermal bloom on the camera screen.",
        "Cold-water leaks and drain drips are equally visible because wet drywall, insulation, and subflooring cool down as moisture evaporates. That cooler thermal signature stands out sharply against dry surrounding framing.",
      ],
      callout: {
        type: "insight",
        title: "Why Multi-Sensor Pinpointing Matters",
        content:
          "Thermal imaging excels at mapping hot-water slab plumes and hidden wall moisture, while acoustic ground sonar hears pressurized pinhole sprays and electronic tracer gas confirms exact break coordinates.",
      },
    },
    {
      id: "when-to-book-infrared-leak-detection",
      title: "When to Request Infrared Water Leak Detection",
      paragraphs: [
        "Schedule a non-invasive infrared leak detection inspection whenever your IRWD water meter's low-flow indicator spins with all fixtures shut off, you feel warm patches on tile or engineered hardwood, you notice bubbling baseboards, or your water bill spikes unexpectedly.",
        "Call (949) 539-8503 to connect with an Irvine and Orange County leak detection specialist equipped with FLIR thermal imaging and acoustic locating gear.",
      ],
    },
  ],
  faqs: [
    {
      id: "ir-faq-1",
      question: "Can infrared leak detection find cold-water slab leaks?",
      answer:
        "Infrared cameras can detect temperature drops from dampness or evaporative cooling, but cold-water slab leaks beneath thick concrete are typically pinpointed by pairing thermal imaging with electronic acoustic ground microphones.",
    },
    {
      id: "ir-faq-2",
      question: "Does infrared leak detection damage floors or walls?",
      answer:
        "No. Infrared thermal imaging is 100% non-contact and non-destructive, protecting hardwood, tile, stone, and finished drywall from exploratory demolition.",
    },
  ],
  conclusion: {
    heading: "Locate Hidden Leaks Without Guesswork",
    paragraphs: [
      "Infrared leak detection eliminates random drywall cutouts and speculative jackhammering, saving homeowners thousands in restoration costs.",
    ],
    keyTakeaway:
      "Call (949) 539-8503 to schedule non-invasive infrared and acoustic leak detection in Irvine or anywhere in Orange County.",
  },
};
