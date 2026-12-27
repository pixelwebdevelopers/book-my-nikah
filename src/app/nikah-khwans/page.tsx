import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, Scale, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { getAllActiveProviders } from "@/lib/services-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { NikahKhwansDirectory } from "@/components/services/NikahKhwansDirectory";
import { ServiceCityCards } from "@/components/services/ServiceCityCards";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Nikah Khwans in Pakistan — Traditional, Online & Court Marriage",
  description:
    "Book Union Council and Cantonment Board registered Nikah Khwans in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan for Traditional Nikah, Online Nikah, and Court Marriage.",
  path: "/nikah-khwans",
  keywords: [
    "Nikah Khwan Pakistan",
    "Nikah Khwan service in Pakistan",
    "Registered Nikah Khwan Lahore Karachi Islamabad",
    "Book Nikah Khwan online",
    "Nikah Khwan Rawalpindi Faisalabad Multan",
  ],
});

const DIRECTORY_CITIES = [
  {
    city: "Lahore",
    href: "/traditional-nikah/lahore",
    image: "/images/city-lahore.webp",
    imageAlt: "Badshahi Mosque in Lahore",
    tagline: "Nikah Khwan in Lahore",
    areas:
      "DHA, Gulberg, Model Town, Johar Town, Cantt & Bahria Town (MCL & LCB).",
    ctaLabel: "View Lahore Page",
  },
  {
    city: "Karachi",
    href: "/traditional-nikah/karachi",
    image: "/images/city-karachi.webp",
    imageAlt: "Mazar-e-Quaid in Karachi",
    tagline: "Nikah Khwan in Karachi",
    areas:
      "DHA, Clifton, PECHS, Gulshan & North Nazimabad (TMC & CBC, 18+ Sindh law).",
    ctaLabel: "View Karachi Page",
  },
  {
    city: "Islamabad",
    href: "/traditional-nikah/islamabad",
    image: "/images/city-islamabad.webp",
    imageAlt: "Faisal Mosque in Islamabad",
    tagline: "Nikah Khwan in Islamabad",
    areas:
      "F-6, F-7, F-8, F-10, E-11, DHA & Bahria Enclave (ICT & MoFA-ready).",
    ctaLabel: "View Islamabad Page",
  },
  {
    city: "Rawalpindi",
    href: "/traditional-nikah/rawalpindi",
    image: "/images/city-rawalpindi.webp",
    imageAlt: "Historic architecture in Rawalpindi",
    tagline: "Nikah Khwan in Rawalpindi",
    areas:
      "Bahria Town, DHA, Chaklala Scheme III, Saddar & Satellite Town (RCB & MCR).",
    ctaLabel: "View Rawalpindi Page",
  },
  {
    city: "Faisalabad",
    href: "/traditional-nikah/faisalabad",
    image: "/images/city-faisalabad.webp",
    imageAlt: "Clock Tower in Faisalabad",
    tagline: "Nikah Khwan in Faisalabad",
    areas:
      "D Ground, Peoples Colony, Madina Town, Civil Lines & Canal Road (MCF UC).",
    ctaLabel: "View Faisalabad Page",
  },
  {
    city: "Multan",
    href: "/traditional-nikah/multan",
    image: "/images/city-multan.webp",
    imageAlt: "Tomb of Shah Rukn-e-Alam in Multan",
    tagline: "Nikah Khwan in Multan",
    areas:
      "Multan Cantt, Gulgasht, Bosan Road, Model Town & DHA Multan (MCB & UC).",
    ctaLabel: "View Multan Page",
  },
];

const DIRECTORY_FAQS = [
  {
    question: "How are Nikah Khwans verified on BookMyNikah?",
    answer:
      "Every Nikah Khwan is screened for a valid Union Council or Cantonment Board Nikah Registrar license, CNIC identity, and practical ceremony experience before appearing in our directory.",
  },
  {
    question: "Can I book the same Nikah Khwan for Online Nikah from any city?",
    answer:
      "Yes. Online Nikah ceremonies operate through one unified legal & Shariah workflow regardless of which Pakistani city your family or witnesses reside in. Visit our Online Nikah page for full Wakeel and video details.",
  },
  {
    question: "Is there any platform fee to contact a Nikah Khwan?",
    answer:
      "No. Browsing profiles and contacting verified Nikah Khwans directly via Call or WhatsApp on BookMyNikah is completely free for families.",
  },
  {
    question: "Can I verify a Nikah Khwan's Union Council license before the ceremony?",
    answer:
      "Yes. You can ask any listed Nikah Khwan for their Union Council or Cantonment Board license number and ward name, and confirm they use a serially numbered bound Form II Nikah register.",
  },
  {
    question: "What languages do Nikah Khwans on BookMyNikah speak?",
    answer:
      "Listed scholars speak Urdu, Arabic, English, Punjabi, Sindhi, Saraiki, and Pashto depending on the city—many offer bilingual Urdu and English Nikah sermons.",
  },
  {
    question: "Can I book a Nikah Khwan for urgent same-day or next-day ceremonies?",
    answer:
      "Yes. Because you contact Nikah Khwans directly via Call or WhatsApp, urgent same-day Court Marriage or next-day Traditional Nikah bookings can be confirmed immediately based on availability.",
  },
];

async function DirectoryContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ city?: string; service?: string }>;
}) {
  const [providers, params] = await Promise.all([
    getAllActiveProviders(),
    searchParamsPromise,
  ]);
  return (
    <NikahKhwansDirectory
      providers={providers}
      initialCity={params.city}
      initialService={params.service}
    />
  );
}

export default function NikahKhwansPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string; service?: string }>;
}) {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Nikah Khwans", path: "/nikah-khwans" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Verified Nikah Khwans Directory in Pakistan",
      description:
        "Directory of Union Council and Cantonment Board licensed Nikah Khwans across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
      url: `${siteConfig.url}/nikah-khwans`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: DIRECTORY_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Nikah Khwans" },
          ]}
          badge="Registered Nikah Khwans · 6 Major Cities"
          title="Nikah Khwans in Pakistan"
          description="Book our registered Nikah Khwans for Traditional Nikah, Online Nikah, or Court Marriage across Pakistan—and connect directly via Call or WhatsApp."
          imageSrc="/images/nikah-khwans-hero.webp"
          imageAlt="Registered Pakistani Nikah Khwan reviewing an official Nikah Nama register"
          primaryCta={{ label: "Book a Nikah Khwan", href: "#directory" }}
          secondaryCta={{ label: "Online Nikah Guide", href: "/online-nikah" }}
        />

        {/* Interactive Filterable Directory */}
        <section id="directory" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Our Registered Team
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Browse Licensed Nikah Khwans
              </h2>
            </div>

            <Suspense
              fallback={
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-72 animate-pulse rounded-2xl border border-brand-border bg-brand-surface"
                    />
                  ))}
                </div>
              }
            >
              <DirectoryContent searchParamsPromise={searchParams} />
            </Suspense>
          </div>
        </section>

        {/* City Landing Pages Interlinking */}
        <ServiceCityCards
          headingId="directory-cities-heading"
          eyebrow="Dedicated City Guides"
          title="Explore Nikah Khwans by City"
          subtitle="Select your city for neighborhood coverage, Union Council & Cantonment registration rules, and local ceremony details."
          cities={DIRECTORY_CITIES}
        />

        {/* Service Pathways Banner */}
        <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <Link
                href="/traditional-nikah"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <ShieldCheck className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Traditional Nikah
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  In-person home, masjid, or marquee ceremonies with official
                  Nikah Nama registration.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Traditional Nikah <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/online-nikah"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Globe className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Online Nikah (All Cities &amp; Overseas)
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  One unified, Shariah-compliant remote video Nikah workflow via
                  Google Meet or Zoom with Wakeel support.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Online Nikah <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/court-marriage"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Scale className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Court Marriage
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Private, same-day legal marriage registration in licensed
                  chambers under MFLO 1961.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Court Marriage <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Directory FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={DIRECTORY_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
