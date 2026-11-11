import { BUSINESS_INFO, BUSINESS_PHONE } from "@/config/business";
import { FAQ_CATEGORIES, FAQS_DATA } from "@/data/faqs";

export function generateGlobalStructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "Plumber"],
    "@id": `${BUSINESS_INFO.domain}/#organization`,
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.name,
    alternateName: ["Spectrum Plumbing", "Spectrum Plumbing Irvine CA"],
    url: `${BUSINESS_INFO.domain}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${BUSINESS_INFO.domain}/#logo`,
      url: `${BUSINESS_INFO.domain}/logo.png`,
      contentUrl: `${BUSINESS_INFO.domain}/logo.png`,
      caption: `${BUSINESS_INFO.name} Logo`,
      width: 512,
      height: 512,
    },
    image: `${BUSINESS_INFO.domain}/logo.png`,
    description:
      "Local plumbing referral and information platform connecting Irvine homeowners with independent plumbing specialists.",
    telephone: BUSINESS_PHONE.raw,
    email: "contact@spectrumplumbingirvine.com",
    priceRange: "$$",
    currenciesAccepted: "USD",
    paymentAccepted: "Cash, Credit Card, Check",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.6509,
      longitude: -117.7447,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: [
      {
        "@type": "City",
        name: "Irvine",
        containedInPlace: {
          "@type": "State",
          name: "California",
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "Orange County, California",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: BUSINESS_PHONE.raw,
        contactType: "customer service",
        areaServed: "US-CA",
        availableLanguage: ["en", "English"],
        contactOption: "TollFree",
      },
      {
        "@type": "ContactPoint",
        telephone: BUSINESS_PHONE.raw,
        contactType: "emergency",
        areaServed: "US-CA",
        availableLanguage: ["en", "English"],
      },
    ],
    sameAs: [
      "https://www.facebook.com/spectrumplumbingirvine",
      "https://www.linkedin.com/company/spectrumplumbingirvine",
      "https://twitter.com/spectrumirvine",
      "https://www.yelp.com/biz/spectrum-plumbing-irvine",
    ],
    knowsAbout: [
      "Residential Plumbing",
      "Commercial Plumbing",
      "Emergency Drain Cleaning",
      "Water Heater Repair & Replacement",
      "Tankless Water Heater Descaling",
      "Electronic Slab Leak Detection",
      "Whole-Home Repiping",
      "Backflow Testing & Certification",
      "Hydro Jetting Sewer Lines",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BUSINESS_INFO.domain}/#website`,
    url: `${BUSINESS_INFO.domain}/`,
    name: BUSINESS_INFO.name,
    description:
      "Plumbing information and phone referral service for Irvine, CA residents.",
    publisher: {
      "@id": `${BUSINESS_INFO.domain}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BUSINESS_INFO.domain}/search/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en-US",
  };

  return [organizationSchema, websiteSchema];
}

export function generateHomepageStructuredData() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BUSINESS_INFO.canonicalUrl}#webpage`,
    url: BUSINESS_INFO.canonicalUrl,
    name: "Plumber in Irvine, CA | 24/7 Emergency Plumbing Services",
    isPartOf: {
      "@id": `${BUSINESS_INFO.domain}/#website`,
    },
    about: {
      "@id": `${BUSINESS_INFO.domain}/#organization`,
    },
    description:
      "Find professional plumbing help in Irvine, CA. Fast 24/7 phone assistance for emergency plumbing, slab leak detection, water heater repairs, and drain clearing.",
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Plumbing Referral and Information Service",
    provider: {
      "@id": `${BUSINESS_INFO.domain}/#organization`,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Irvine",
        containedInPlace: {
          "@type": "State",
          name: "California",
        },
      },
      {
        "@type": "AdministrativeArea",
        name: "Orange County, California",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Irvine Comprehensive Plumbing Solutions",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "24/7 Emergency Plumbing Services",
            description: "Rapid telephone triage and dispatch for urgent residential pipe bursts, gas leaks, and mainline sewage backups.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Electronic Slab Leak Detection & Repair",
            description: "Non-invasive acoustic locating and infrared thermal imaging for pressurized copper leaks under concrete foundations.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Water Heater Repair & Replacement",
            description: "Diagnosis, sediment flushing, and installation for tankless and high-efficiency tank water heaters in Irvine homes.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Drain Cleaning & Hydro Jetting",
            description: "Heavy-duty 4,000 PSI hydro jetting and motorized snaking for stubborn clogs, grease buildup, and root intrusion.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Whole-Home Copper & PEX Repiping",
            description: "Complete water supply line replacements with Type L copper and Uponor PEX-a piping for aging Irvine residences.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Sewer Line Inspection & Trenchless Repair",
            description: "High-definition video camera pipeline diagnostics, pipe bursting, and epoxy cured-in-place pipe (CIPP) lining.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential & Commercial Plumbing Services",
            description: "Full-scale plumbing repairs, PRV pressure regulator calibrations, and fixture installations across Irvine properties.",
          },
        },
      ],
    },
  };

  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${BUSINESS_INFO.canonicalUrl}#faq`,
    mainEntity: FAQS_DATA.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return [webPageSchema, serviceSchema, faqPageSchema];
}

import { ServicePageData } from "@/types/service";

export function generateServiceStructuredData(service: ServicePageData) {
  const serviceUrl = `${BUSINESS_INFO.domain}/services/${service.slug}/`;

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${serviceUrl}#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BUSINESS_INFO.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${BUSINESS_INFO.domain}/services/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: serviceUrl,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.name,
    serviceType: service.name,
    url: serviceUrl,
    description: service.seo.description,
    provider: {
      "@type": "Organization",
      "@id": `${BUSINESS_INFO.domain}/#organization`,
      name: BUSINESS_INFO.name,
      url: BUSINESS_INFO.domain,
      telephone: BUSINESS_PHONE.raw,
    },
    areaServed: {
      "@type": "City",
      name: "Irvine",
      containedInPlace: {
        "@type": "State",
        name: "California",
      },
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        description: "Call (949) 539-8503 for telephone diagnostic triage and service pricing factors.",
      },
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${serviceUrl}#webpage`,
    url: serviceUrl,
    name: service.seo.title,
    description: service.seo.description,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${BUSINESS_INFO.domain}/#website`,
      url: BUSINESS_INFO.domain,
      name: BUSINESS_INFO.name,
    },
    inLanguage: "en-US",
  };

  const faqSchema =
    service.faqs && service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return [breadcrumbsSchema, serviceSchema, webPageSchema, ...(faqSchema ? [faqSchema] : [])];
}

import { LocationPageData } from "@/types/location";

export function generateLocationStructuredData(location: LocationPageData) {
  const locationUrl = `${BUSINESS_INFO.domain}/service-areas/${location.slug}/`;

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${locationUrl}#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BUSINESS_INFO.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Service Areas",
        item: `${BUSINESS_INFO.domain}/service-areas/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.name,
        item: locationUrl,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${locationUrl}#service`,
    name: `Plumbing Services in ${location.name}, Irvine`,
    serviceType: "Plumbing Referral and Information Service",
    url: locationUrl,
    description: location.seo.description,
    provider: {
      "@type": "Organization",
      "@id": `${BUSINESS_INFO.domain}/#organization`,
      name: BUSINESS_INFO.name,
      url: BUSINESS_INFO.domain,
      telephone: BUSINESS_PHONE.raw,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${location.name}, Irvine, CA`,
      containedInPlace: {
        "@type": "City",
        name: "Irvine",
        containedInPlace: {
          "@type": "State",
          name: "California",
        },
      },
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        description: "Call (949) 539-8503 for telephone diagnostic triage and plumbing service factors.",
      },
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${locationUrl}#webpage`,
    url: locationUrl,
    name: location.seo.title,
    description: location.seo.description,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${BUSINESS_INFO.domain}/#website`,
      url: BUSINESS_INFO.domain,
      name: BUSINESS_INFO.name,
    },
    inLanguage: "en-US",
  };

  const faqSchema =
    location.faqs && location.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: location.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return [breadcrumbsSchema, serviceSchema, webPageSchema, ...(faqSchema ? [faqSchema] : [])];
}

import { BlogPost } from "@/types/blog";

export function generateBlogPostStructuredData(post: BlogPost) {
  const postUrl = `${BUSINESS_INFO.domain}/blog/${post.slug}/`;

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${postUrl}#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BUSINESS_INFO.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${BUSINESS_INFO.domain}/blog/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  };

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    headline: post.title,
    description: post.description,
    url: postUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    image: [
      post.featuredImage.src.startsWith("http")
        ? post.featuredImage.src
        : `${BUSINESS_INFO.domain}${post.featuredImage.src}`,
    ],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author.name,
      url: `${BUSINESS_INFO.domain}${post.author.profileUrl || "/authors/spectrum-editorial-team/"}`,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS_INFO.name,
      url: BUSINESS_INFO.domain,
      logo: {
        "@type": "ImageObject",
        url: `${BUSINESS_INFO.domain}/logo.png`,
      },
    },
    articleSection: post.category,
    inLanguage: "en-US",
  };

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return [breadcrumbsSchema, blogPostingSchema, ...(faqSchema ? [faqSchema] : [])];
}

export function generateSitemapStructuredData() {
  const sitemapUrl = `${BUSINESS_INFO.domain}/sitemap/`;

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${sitemapUrl}#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BUSINESS_INFO.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "HTML Sitemap",
        item: sitemapUrl,
      },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${sitemapUrl}#webpage`,
    url: sitemapUrl,
    name: "HTML Sitemap & Complete Directory | Spectrum Plumbing Irvine",
    description:
      "Explore the complete index of plumbing services, Irvine neighborhood guides, educational troubleshooting articles, company information, and legal policies.",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${BUSINESS_INFO.domain}/#website`,
      url: `${BUSINESS_INFO.domain}/`,
      name: BUSINESS_INFO.name,
    },
    about: {
      "@id": `${BUSINESS_INFO.domain}/#organization`,
    },
    inLanguage: "en-US",
  };

  return [breadcrumbsSchema, webPageSchema];
}

export function generateAccessibilityStructuredData() {
  const pageUrl = `${BUSINESS_INFO.domain}/accessibility/`;

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BUSINESS_INFO.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Accessibility Statement",
        item: pageUrl,
      },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Accessibility Statement | Spectrum Plumbing Irvine",
    description:
      "Spectrum Plumbing Irvine is committed to digital accessibility. Learn about our WCAG 2.1 AA conformance targets, assistive technology features, and feedback channels.",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${BUSINESS_INFO.domain}/#website`,
      url: `${BUSINESS_INFO.domain}/`,
      name: BUSINESS_INFO.name,
    },
    about: {
      "@id": `${BUSINESS_INFO.domain}/#organization`,
    },
    inLanguage: "en-US",
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#article`,
    isPartOf: {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
    },
    headline: "Accessibility Statement | Spectrum Plumbing Irvine",
    description:
      "Spectrum Plumbing Irvine is committed to digital accessibility. Learn about our WCAG 2.1 AA conformance targets, assistive technology features, and feedback channels.",
    url: pageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    image: [`${BUSINESS_INFO.domain}/og-image.jpg`],
    datePublished: "2026-10-19T00:00:00Z",
    dateModified: "2026-10-19T00:00:00Z",
    author: {
      "@type": "Organization",
      "@id": `${BUSINESS_INFO.domain}/#organization`,
      name: BUSINESS_INFO.name,
      url: `${BUSINESS_INFO.domain}/`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${BUSINESS_INFO.domain}/#organization`,
      name: BUSINESS_INFO.name,
      url: `${BUSINESS_INFO.domain}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${BUSINESS_INFO.domain}/#logo`,
        url: `${BUSINESS_INFO.domain}/logo.png`,
      },
    },
    inLanguage: "en-US",
  };

  return [breadcrumbsSchema, webPageSchema, articleSchema];
}

export function generateFAQPageStructuredData() {
  const pageUrl = `${BUSINESS_INFO.domain}/faq/`;

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BUSINESS_INFO.domain}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Plumbing FAQ",
        item: pageUrl,
      },
    ],
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Plumbing Frequently Asked Questions | Spectrum Plumbing Irvine",
    description:
      "Find clear answers to common residential plumbing questions in Irvine, CA. Slab leaks, water heater maintenance, drain clogs, pricing, and phone triage. Call (949) 539-8503.",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${BUSINESS_INFO.domain}/#website`,
      url: `${BUSINESS_INFO.domain}/`,
      name: BUSINESS_INFO.name,
    },
    about: {
      "@id": `${BUSINESS_INFO.domain}/#organization`,
    },
    inLanguage: "en-US",
  };

  const allFaqItems = FAQ_CATEGORIES.flatMap((cat) => cat.items);

  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
    },
    mainEntity: allFaqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return [breadcrumbsSchema, webPageSchema, faqPageSchema];
}

export function generateBreadcrumbsStructuredData(
  pageUrl: string,
  items: { name: string; url?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumbs`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url || pageUrl,
    })),
  };
}






