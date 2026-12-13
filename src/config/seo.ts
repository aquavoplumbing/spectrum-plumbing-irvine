import { Metadata } from "next";
import { BUSINESS_INFO, BUSINESS_PHONE } from "./business";

export const DEFAULT_SEO: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.domain),
  title: {
    default: "Plumber Irvine CA | 24/7 Plumbing, Drain & Leak Repair",
    template: "%s | Spectrum Plumbing",
  },
  description:
    "Need a licensed plumber in Irvine & Orange County? 24/7 plumbing services, drain cleaning, slab leak & water heater repair. Call (949) 539-8503.",
  alternates: {
    canonical: BUSINESS_INFO.canonicalUrl,
  },
  keywords: [
    "plumber Irvine CA",
    "plumber near me",
    "local plumber Irvine",
    "licensed plumber Irvine CA",
    "24/7 plumber Irvine",
    "same day plumber Irvine",
    "residential plumber Irvine",
    "commercial plumber Irvine",
    "plumbing Irvine CA",
    "plumbing services Irvine CA",
    "plumbing company near me",
    "plumbing repair Irvine CA",
    "plumbing contractor Irvine",
    "plumbing installation Irvine",
    "plumbing inspection Irvine",
    "plumbing maintenance Irvine",
    "Orange County plumber",
    "Orange County plumbing services",
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  creator: BUSINESS_INFO.name,
  publisher: BUSINESS_INFO.name,
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48 32x32 16x16" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS_INFO.canonicalUrl,
    siteName: BUSINESS_INFO.name,
    title: "Plumber Irvine CA | 24/7 Plumbing, Drain & Leak Repair",
    description:
      "Need a licensed plumber in Irvine & Orange County? 24/7 plumbing services, drain cleaning, slab leak & water heater repair. Call (949) 539-8503.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Spectrum Plumbing Irvine - 24/7 Plumber & Plumbing Services in Irvine, CA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plumber Irvine CA | 24/7 Plumbing, Drain & Leak Repair",
    description:
      "Need a licensed plumber in Irvine & Orange County? 24/7 plumbing services, drain cleaning, slab leak & water heater repair. Call (949) 539-8503.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "-LsnZGc0g7U-jBK_75ePQTa3pRtGD93NLXbH3N9xBtY",
  },
};

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Spectrum Plumbing Irvine - Local Plumbing Assistance in Irvine, CA",
};

export function buildOpenGraph(options: {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article" | "profile";
  images?: Array<{ url: string; width?: number; height?: number; alt?: string }>;
}) {
  return {
    title: options.title,
    description: options.description,
    url: options.url,
    siteName: BUSINESS_INFO.name,
    locale: "en_US",
    type: options.type || "website",
    images: options.images || [DEFAULT_OG_IMAGE],
  };
}
