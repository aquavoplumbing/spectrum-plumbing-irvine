import { Metadata } from "next";
import { BUSINESS_INFO, BUSINESS_PHONE } from "./business";

export const DEFAULT_SEO: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.domain),
  title: {
    default: "Plumber in Irvine, CA | 24/7 Emergency Plumbing Services",
    template: "%s | Spectrum Plumbing",
  },
  description:
    "Need a reliable plumber in Irvine, CA? Spectrum Plumbing connects you with 24/7 emergency plumbing, slab leak detection, water heaters & drain repair. Call (949) 539-8503.",
  alternates: {
    canonical: BUSINESS_INFO.canonicalUrl,
  },
  keywords: [
    "plumber in Irvine CA",
    "plumbing services near me",
    "emergency plumber near me",
    "24 7 plumber near me",
    "same day plumber near me",
    "plumbing repair near me",
    "licensed plumber near me",
    "local plumber Irvine",
    "plumbing company near me",
    "residential plumbing Irvine",
    "commercial plumber Irvine",
    "slab leak detection Irvine CA",
    "water heater repair Irvine",
    "drain cleaning Irvine CA",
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
    title: "Plumber in Irvine, CA | 24/7 Emergency Plumbing Services",
    description:
      "Connect with local plumbing professionals in Irvine, CA. Fast 24/7 phone dispatch for water heaters, drain cleaning, slab leak detection, and emergency repairs. Call (949) 539-8503.",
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
    title: "Plumber in Irvine, CA | 24/7 Emergency Plumbing Services",
    description:
      "Need a plumber in Irvine, CA? 24/7 emergency dispatch, slab leak detection, water heater & drain repairs. Call (949) 539-8503 to speak with a local specialist.",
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
