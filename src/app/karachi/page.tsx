import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, Home, MapPin, Scale } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { CityServiceProvidersSection } from "@/components/cities/CityServiceProvidersSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Nikah Khwan & Marriage Services in Karachi",
  description:
    "Find verified Nikah Khwans in Karachi for Traditional Nikah, Online Nikah, and 18+ Court Marriage across DHA, Clifton, PECHS, Gulshan, and North Nazimabad.",
  path: "/karachi",
  keywords: [
    "Nikah Khwan in Karachi",
    "Nikah services Karachi",
    "Court Marriage in Karachi",
    "Online Nikah Karachi",
    "Nikah Registrar DHA Clifton Karachi",
  ],
});

const KARACHI_AREAS = [
  "DHA Phases 1–8",
  "Clifton Blocks 1–9",
  "PECHS & Bahadurabad",
  "Gulshan-e-Iqbal & Jauhar",
  "North Nazimabad & FB Area",
  "Malir Cantt & Shahrah-e-Faisal",
  "Saddar & City Courts",
  "Bahria Town Karachi",
];

const KARACHI_FAQS = [
  {
    question: "What Nikah services are available in Karachi on BookMyNikah?",
    answer:
      "Families in Karachi can book verified Nikah Khwans for Traditional Nikah (home, masjid, marquee), Online Nikah via Google Meet/Zoom with Wakeel proxy, and same-day 18+ Court Marriage in private chambers.",
  },
  {
    question: "What is the minimum age for Nikah and Court Marriage in Karachi?",
    answer:
      "Under the Sindh Child Marriage Restraint Act 2013, both the bride and groom must be strictly 18 years or older with valid original CNICs or NICOPs.",
  },
  {
    question: "Which authorities register marriages in Karachi?",
    answer:
      "Marriages are registered via Karachi Town Municipal Corporations (TMCs) or Clifton Cantonment Board (CBC) / Malir Cantonment Board for computerized NADRA MRC issuance.",
  },
];

export default function KarachiCityHubPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Karachi", path: "/karachi" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khwan, Online Nikah & Court Marriage in Karachi",
      areaServed: { "@type": "City", name: "Karachi" },
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/karachi`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: KARACHI_FAQS.map((f) => ({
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
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Karachi" }]}
          badge="Karachi · TMC & CBC Registered"
          title="Verified Nikah Khwans & Marriage Services in Karachi"
          description="Connect directly with licensed Nikah Khwans in Karachi for Traditional Nikah, Online Nikah, and 18+ Court Marriage across DHA, Clifton, PECHS, Gulshan, and North Nazimabad."
          imageSrc="/images/city-karachi.webp"
          imageAlt="Mazar-e-Quaid in Karachi representing verified Nikah services in Karachi"
          primaryCta={{ label: "Browse Karachi Registrars", href: "#providers" }}
          secondaryCta={{
            label: "Explore Karachi Services",
            href: "#services",
          }}
        />

        <AeoSummaryTable
          headingId="karachi-hub-summary"
          eyebrow="Karachi Overview"
          title="Marriage Registration & Nikah Services in Karachi"
          directAnswer="BookMyNikah connects families in Karachi with TMC and Clifton Cantonment Board (CBC) licensed Nikah Khwans for Traditional Nikah ceremonies, discreet 18+ Court Marriage chambers, and Online Nikah for overseas spouses—producing a valid Nikah Nama and NADRA MRC."
          rows={[
            { label: "Services Available", value: "Traditional Nikah, Online Nikah & Court Marriage" },
            { label: "Key Areas", value: "DHA, Clifton, PECHS, Gulshan, North Nazimabad, Malir Cantt" },
            { label: "Registration Bodies", value: "Karachi TMCs & Clifton Cantonment Board (CBC)" },
            { label: "Minimum Age (Sindh)", value: "Strictly 18+ years for both bride and groom" },
          ]}
          regulationNote={{
            lawName: "Sindh Provincial Law",
            title: "Karachi & Sindh Regulations",
            details: [
              "Strictly regulated by the Sindh Child Marriage Restraint Act 2013—zero exceptions below age 18.",
              "Original valid CNICs or NICOPs of both partners and two adult witnesses are mandatory.",
            ],
          }}
        />

        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-72 animate-pulse rounded-2xl border border-brand-border bg-brand-surface"
                  />
                ))}
              </div>
            </div>
          }
        >
          <CityServiceProvidersSection city="Karachi" />
        </Suspense>

        <section
          id="services"
          className="border-t border-brand-border bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Nikah Pathways in Karachi
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <Link
                href="/traditional-nikah/karachi"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Home className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Traditional Nikah in Karachi
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Home, masjid, and evening marquee ceremonies across DHA,
                  Clifton, PECHS, and Gulshan.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Karachi Traditional Nikah{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/online-nikah"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Globe className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Online Nikah (Karachi &amp; Overseas)
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Remote video Nikah via Google Meet or Zoom with Wakeel proxy
                  and Karachi TMC/CBC registration.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Online Nikah <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/court-marriage/karachi"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Scale className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Court Marriage in Karachi
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Same-day, 18+ private legal marriage registration in Clifton,
                  DHA, Saddar, and PECHS.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Karachi Court Marriage{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                Karachi Neighborhoods Covered
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {KARACHI_AREAS.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-3 py-1.5 text-xs font-medium text-brand-ink"
                  >
                    <MapPin className="h-3 w-3 text-brand-accent-ink" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Nikah Services FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={KARACHI_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
