import React, { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SearchClient } from "./SearchClient";
import { BUSINESS_INFO } from "@/config/business";
import { generateBreadcrumbsStructuredData } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Search Services & Guides",
  description:
    "Search across Spectrum Plumbing Irvine's services directory, Irvine neighborhood guides, troubleshooting articles, and FAQs.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${BUSINESS_INFO.domain}/search/`,
  },
  openGraph: {
    title: "Search Services & Guides | Spectrum Plumbing",
    description:
      "Search across Spectrum Plumbing Irvine's services directory, Irvine neighborhood guides, and troubleshooting articles.",
    url: `${BUSINESS_INFO.domain}/search/`,
    siteName: BUSINESS_INFO.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Spectrum Plumbing Irvine - Search",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Search Plumbing Services & Guides | Spectrum Plumbing Irvine",
    description:
      "Search across Spectrum Plumbing Irvine's services directory, Irvine neighborhood guides, and troubleshooting articles.",
    images: ["/og-image.jpg"],
  },
};

export default function SearchPage() {
  const breadcrumbSchema = generateBreadcrumbsStructuredData(
    `${BUSINESS_INFO.domain}/search/`,
    [
      { name: "Home", url: `${BUSINESS_INFO.domain}/` },
      { name: "Search", url: `${BUSINESS_INFO.domain}/search/` },
    ]
  );

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />

      <main id="main-content" className="flex-1 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] mb-6">
            <Link href="/" className="hover:text-[#087BDB]">
              Home
            </Link>{" "}
            / <span className="text-[#0F172A] font-semibold">Search</span>
          </nav>

          <SectionHeading
            as="h1"
            badge="Instant Site Search"
            title={
              <>
                Search Services, Guides &amp;{" "}
                <span className="gradient-text-accent">Neighborhoods</span>
              </>
            }
            subtitle="Quickly find answers to specific plumbing concerns across Irvine, California."
            centered={true}
          />

          <div className="mt-10">
            <Suspense
              fallback={
                <div className="text-center py-12 text-sm text-[#64748B]">
                  Loading search interface...
                </div>
              }
            >
              <SearchClient />
            </Suspense>
          </div>
        </div>
      </main>

      <Footer />
      <MobileCallBar />
    </div>
  );
}
