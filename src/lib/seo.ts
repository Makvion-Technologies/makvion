import type { Metadata } from "next";
import { site, contactConfig } from "@/lib/site";

/** Per-page metadata: absolute title, description, canonical, hreflang, Open Graph and Twitter. */
export function pageMeta({
  path,
  title,
  description,
  keywords = [],
  type = "website",
}: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title: { absolute: title },
    description,
    keywords,
    // Homepage canonical is rendered by app/page.tsx so it keeps the trailing slash that Next strips here.
    alternates: { ...(path === "/" ? {} : { canonical: path }), languages: { "en-IN": url, "x-default": url } },
    openGraph: {
      type,
      siteName: site.shortName,
      url,
      title,
      description,
      locale: "en_IN",
      images: [{ url: `${site.url}/opengraph-image`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${site.url}/twitter-image`],
    },
  };
}

export const ORG_ID = `${site.url}/#organization`;
export const BUSINESS_ID = `${site.url}/#business`;
export const WEBSITE_ID = `${site.url}/#website`;

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: site.name,
      legalName: "Makvion Technologies LLP",
      identifier: { "@type": "PropertyValue", propertyID: "LLPIN", value: site.llpin },
      alternateName: ["Makvion", "Makvion Technologies", "Makvion Technologies LLP"],
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/logo-green.png` },
      email: site.email,
      telephone: `+${contactConfig.phoneNumber}`,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.addressParts.street,
        addressLocality: site.addressParts.locality,
        addressRegion: site.addressParts.region,
        postalCode: site.addressParts.postalCode,
        addressCountry: site.addressParts.country,
      },
      sameAs: site.sameAs,
    },
    {
      "@type": "ProfessionalService",
      "@id": BUSINESS_ID,
      name: site.name,
      alternateName: ["Makvion", "Makvion Technologies", "Makvion Technologies LLP"],
      url: site.url,
      image: `${site.url}/opengraph-image`,
      logo: `${site.url}/logo-green.png`,
      email: site.email,
      telephone: `+${contactConfig.phoneNumber}`,
      parentOrganization: { "@id": ORG_ID },
      sameAs: site.sameAs,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.addressParts.street,
        addressLocality: site.addressParts.locality,
        addressRegion: site.addressParts.region,
        postalCode: site.addressParts.postalCode,
        addressCountry: site.addressParts.country,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "10:00",
          closes: "19:00",
        },
      ],
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "City", name: "Mumbai" },
        { "@type": "City", name: "Delhi" },
        { "@type": "City", name: "Bengaluru" },
        { "@type": "City", name: "Hyderabad" },
        { "@type": "City", name: "Pune" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "City", name: "Surat" },
        { "@type": "City", name: "Jaipur" },
      ],
      knowsAbout: [
        "Website design in India",
        "Custom web development",
        "WordPress and WooCommerce development",
        "Shopify, Dukaan, Wix and Webflow store setup",
        "E-commerce website development",
        "B2B manufacturing websites",
        "Custom web applications and SaaS",
        "Website redesign and Core Web Vitals",
        "Technical SEO and On-Page SEO",
        "Generative Engine Optimization (GEO)",
        "Google Business Profile and Local SEO",
        "Instagram Comment-to-DM and WhatsApp automation",
        "Social media handle setup and management",
        "IndiaMART, Justdial and marketplace catalog operations",
        "Android app development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: site.url,
      name: "Makvion",
      alternateName: ["Makvion Technologies", "Makvion Technologies LLP"],
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
  ],
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "India" },
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished = "2026-12-28",
  dateModified = "2026-12-28",
  image,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}${path}` },
    url: `${site.url}${path}`,
    datePublished,
    dateModified,
    inLanguage: "en-IN",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(image ? { image: `${site.url}${image}` } : { image: `${site.url}/opengraph-image` }),
  };
}
