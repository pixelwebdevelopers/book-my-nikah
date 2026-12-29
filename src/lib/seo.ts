import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface ConstructMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
}

/**
 * Builds consistent Next.js Metadata with canonical URLs, OpenGraph, Twitter cards,
 * and crawler directives for every route.
 */
export function constructMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  keywords = [...siteConfig.keywords],
  image = "/opengraph-image",
  noIndex = false,
  type = "website",
}: ConstructMetadataOptions = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = new URL(normalizedPath, siteConfig.url).toString();

  return {
    title: title ?? {
      default: siteConfig.title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: siteConfig.twitterHandle,
      images: [image],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
        }
      : {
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
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: siteConfig.name,
    url: siteConfig.url,
    logo: new URL("/brand/logo-dark.webp", siteConfig.url).toString(),
    email: siteConfig.contactEmail,
    telephone: "+92-327-4428151",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gulberg III",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      postalCode: "54660",
      addressCountry: "PK",
    },
    areaServed: [
      "Lahore",
      "Karachi",
      "Islamabad",
      "Rawalpindi",
      "Faisalabad",
      "Multan",
    ],
    sameAs: [
      "https://www.crunchbase.com/organization/book-my-nikah",
      "https://www.facebook.com/profile.php?id=61577532671532",
      "https://www.instagram.com/bookmynikah",
      "https://www.youtube.com/@bookmynikah",
      "https://www.linkedin.com/company/bookmynikah",
      "https://x.com/bookmynikah",
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteConfig.url).toString(),
    })),
  };
}

export function buildHowToSchema(options: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: options.name,
    description: options.description,
    step: options.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function buildHomeServicesAndFaqSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Nikah & Nikah Registration Services",
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      areaServed: {
        "@type": "Country",
        name: "Pakistan",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Nikah Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Traditional Nikah",
              description:
                "In-person Nikah ceremony with verified, experienced Nikah Khawans across Pakistan.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Online Nikah",
              description:
                "Shariah-compliant, secure, and legally documented online Nikah ceremony.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Court Marriage",
              description:
                "Complete legal marriage registration and court Nikah documentation support.",
            },
          },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to Book a Verified Nikah Khawan on BookMyNikah",
      description:
        "Find and contact a verified Nikah Khawan for Traditional Nikah, Online Nikah, or Court Marriage in Pakistan.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Choose City and Service",
          text: "Select your city and preferred service: Traditional Nikah, Online Nikah, or Court Marriage.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Review Verified Profiles",
          text: "Compare experienced Nikah Khawans by area, languages, qualifications, and services offered.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Connect Directly via Call or WhatsApp",
          text: "Click Call or WhatsApp on your chosen Nikah Khawan's profile to confirm your date and requirements.",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I book a Nikah Khawan on BookMyNikah?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Select your city and preferred service (Traditional Nikah, Online Nikah, or Court Marriage) in the search bar and contact our registered Nikah Khawan directly via Call or WhatsApp.",
          },
        },
        {
          "@type": "Question",
          name: "Are Online Nikah ceremonies Shariah-compliant and legally valid?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our registered Nikah Khawans conduct online Nikah ceremonies following Islamic Shariah requirements with witnesses and proper Nikah Nama registration.",
          },
        },
        {
          "@type": "Question",
          name: "What documents are required for Traditional Nikah or Court Marriage in Pakistan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Typically valid CNICs of the bride, groom, and witnesses, passport-sized photographs, and guardian details where applicable. Your assigned Nikah Khawan guides you step-by-step.",
          },
        },
        {
          "@type": "Question",
          name: "Are your Nikah Khawans Union Council registered?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every Nikah Khawan on BookMyNikah holds an official Union Council or Cantonment Board Nikah Registrar license and Islamic qualification certificates.",
          },
        },
        {
          "@type": "Question",
          name: "Which cities in Pakistan does BookMyNikah cover?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "BookMyNikah provides registered Nikah Khawan services across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
          },
        },
      ],
    },
  ];
}

export function buildFeaturedKhwansSchema(
  khawans: Array<{
    name: string;
    slug: string;
    city: string;
    avatarUrl?: string | null;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Registered Nikah Khawans in Pakistan",
    itemListElement: khawans.map((nk, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        name: nk.name,
        jobTitle: "Verified Nikah Khawan",
        url: new URL(`/nikah-khawans/${nk.slug}`, siteConfig.url).toString(),
        ...(nk.avatarUrl
          ? { image: new URL(nk.avatarUrl, siteConfig.url).toString() }
          : {}),
        homeLocation: {
          "@type": "City",
          name: nk.city,
        },
      },
    })),
  };
}

export function buildTestimonialsSchema(
  reviews: Array<{
    couple: string;
    city: string;
    rating: number;
    quote: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: String(reviews.length),
      bestRating: "5",
      worstRating: "1",
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.couple,
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(r.rating),
        bestRating: "5",
      },
      reviewBody: r.quote,
    })),
  };
}
