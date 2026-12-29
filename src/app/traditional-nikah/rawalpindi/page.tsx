import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Home,
  Landmark,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, buildHowToSchema, constructMetadata } from "@/lib/seo";
import { getProvidersByService } from "@/lib/services-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { TraditionalVenueCards } from "@/components/services/TraditionalVenueCards";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Nikah Khawan in Rawalpindi — Qazi for Home & Masjid Nikah",
  description:
    "Book a verified, RCB, CCB & Union Council registered Nikah Khawan in Rawalpindi for home, masjid, or marquee Nikah ceremonies across Bahria Town, DHA, Chaklala Scheme III, Saddar, and Satellite Town.",
  path: "/traditional-nikah/rawalpindi",
  keywords: [
    "Nikah Khawan in Rawalpindi",
    "Nikah Registrar Rawalpindi",
    "Traditional Nikah Rawalpindi",
    "Nikah Khawan Bahria Town Rawalpindi",
    "Nikah Khawan Chaklala Cantt Satellite Town",
  ],
});

const RAWALPINDI_AREAS = [
  "Bahria Town Phases 1–8",
  "DHA Rawalpindi",
  "Chaklala Scheme III",
  "Rawalpindi Cantt & Saddar",
  "Satellite Town & Commercial Market",
  "Peshawar Road & Harley Street",
  "Gulraiz & Safari Villas",
  "Morgah & Askari Sectors",
];

const VENUE_FORMATS = [
  {
    icon: Home,
    title: "Home & Lawn Ceremonies in Rawalpindi",
    description:
      "Punctual Nikah Khawans for intimate family ceremonies across Satellite Town, Chaklala Scheme III, and Bahria Town residences.",
  },
  {
    icon: Landmark,
    title: "Masjid Nikah in Cantt & City",
    description:
      "Sunnah-compliant mosque Nikah ceremonies in Saddar, Chaklala, and sector masajid with complete official register documentation.",
  },
  {
    icon: Building2,
    title: "GT Road & Club Marquee Events",
    description:
      "Experienced scholars comfortable with large banquet halls along GT Road, Murree Road, and Garrison venues.",
  },
];

const RAWALPINDI_STEPS = [
  {
    step: "01",
    title: "Select Your Rawalpindi Nikah Khawan",
    detail:
      "Browse verified registrars serving Rawalpindi Cantt, Bahria Town, or Satellite Town and confirm your date directly.",
  },
  {
    step: "02",
    title: "Pre-Verify CNICs & Haq Mehr",
    detail:
      "Share CNICs of the couple and two adult witnesses beforehand so the Punjab Nikah Nama columns are prepared accurately.",
  },
  {
    step: "03",
    title: "Khutbah & Ijab-o-Qubool",
    detail:
      "Your Nikah Khawan delivers the sermon in Urdu, Arabic, or English, confirms free consent, and completes all signatures.",
  },
  {
    step: "04",
    title: "RCB, CCB or MCR Registration",
    detail:
      "The signed Nikah Nama is entered in the Rawalpindi Cantonment Board (RCB), Chaklala Cantonment Board (CCB), or MCR Union Council register.",
  },
];

const RAWALPINDI_FAQS = [
  {
    question: "Which areas of Rawalpindi do your Nikah Khawans cover?",
    answer:
      "Verified Nikah Khawans cover Bahria Town Phases 1–8, DHA Rawalpindi, Chaklala Scheme III, Rawalpindi Cantt, Saddar, Satellite Town, Askari sectors, Gulraiz, and GT Road marquee venues.",
  },
  {
    question:
      "How does Nikah registration differ between Rawalpindi Cantt and City areas?",
    answer:
      "Cantonment areas fall under Rawalpindi Cantonment Board (RCB) or Chaklala Cantonment Board (CCB), whereas city neighborhoods register through Municipal Corporation Rawalpindi (MCR) Union Councils. Your Nikah Khawan guides you to the correct office for your NADRA MRC.",
  },
  {
    question: "Can we book a Nikah Khawan for Bahria Town or DHA Rawalpindi?",
    answer:
      "Yes. Many listed Rawalpindi and twin-city Nikah Khawans regularly serve Bahria Town Phases 1–8 and DHA Rawalpindi residences and marquees.",
  },
  {
    question: "Is an English-translated Khutbah available in Rawalpindi?",
    answer:
      "Yes. Several verified scholars on Book My Nikah offer bilingual Urdu and English sermons upon request.",
  },
  {
    question: "What documents are required for a Traditional Nikah in Rawalpindi?",
    answer:
      "You need original valid CNICs of the bride and groom (18+), two adult Muslim witnesses with original CNICs, agreed Haq Mehr terms, and a Divorce or Death Certificate if previously married.",
  },
  {
    question: "How do we collect our NADRA Marriage Certificate in Rawalpindi?",
    answer:
      "Submit your signed Urdu Nikah Nama and CNIC copies at the Rawalpindi Cantonment Board (RCB), Chaklala CB (CCB), or MCR Union Council where your Nikah Khawan registered the marriage.",
  },
];

async function RawalpindiProvidersSection() {
  const providers = await getProvidersByService(
    "TRADITIONAL_NIKAH",
    "Rawalpindi"
  );
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Rawalpindi"
      hideCityFilter
    />
  );
}

export default function TraditionalNikahRawalpindiPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Rawalpindi", path: "/traditional-nikah/rawalpindi" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan & Traditional Nikah Services in Rawalpindi",
      serviceType: "In-Person Traditional Nikah Ceremony",
      areaServed: { "@type": "City", name: "Rawalpindi" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/traditional-nikah/rawalpindi`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: RAWALPINDI_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan and Register a Nikah in Rawalpindi",
      description:
        "Step-by-step process to book a verified Nikah Khawan in Rawalpindi and register your Nikah Nama with RCB, CCB, or MCR.",
      steps: RAWALPINDI_STEPS.map((s) => ({ name: s.title, text: s.detail })),
    }),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Traditional Nikah", href: "/traditional-nikah" },
            { label: "Rawalpindi" },
          ]}
          badge="Rawalpindi Traditional Nikah"
          title="Nikah Khawan & Qazi in Rawalpindi"
          description="Book an RCB, CCB, or Union Council registered Nikah Khawan in Rawalpindi for home, masjid, or marquee ceremonies across Bahria Town, DHA, Chaklala Scheme III, Saddar, and Satellite Town."
          imageSrc="/images/service-traditional.webp"
          imageAlt="Traditional Pakistani Nikah ceremony in a sunlit Rawalpindi garden marquee"
          primaryCta={{
            label: "Book Rawalpindi Nikah Khawan",
            href: "#providers",
          }}
          secondaryCta={{ label: "Rawalpindi Nikah Process", href: "#process" }}
        />

        <TraditionalVenueCards city="Rawalpindi" />

        {/* AEO Quick Summary & Punjab/Cantt Rules */}
        <AeoSummaryTable
          headingId="rawalpindi-nikah-summary"
          eyebrow="Rawalpindi Nikah At a Glance"
          title="Traditional Nikah & Registration Rules in Rawalpindi"
          directAnswer="A Traditional Nikah in Rawalpindi is conducted by a licensed Nikah Khawan at your home, masjid, or marquee in Bahria Town, DHA, Chaklala, or Satellite Town. After Ijab-o-Qubool before two adult witnesses, the four-part Punjab Nikah Nama is entered into the RCB, CCB, or MCR register for your NADRA MRC."
          rows={[
            { label: "Venue Options", value: "Home, Masjid, Garrison Club, or Marquee" },
            { label: "Registration Authority", value: "Rawalpindi Cantonment Board (RCB), Chaklala CB (CCB), or MCR Union Council" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC / NICOP" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "NADRA MRC Eligibility", value: "Yes — issued after RCB, CCB, or MCR register entry" },
          ]}
          regulationNote={{
            lawName: "Punjab & Cantt Law",
            title: "Rawalpindi & Punjab Nikah Regulations",
            details: [
              "Governed by MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015 across all Rawalpindi jurisdictions.",
              "Cantonment areas (Saddar, Chaklala Scheme III) register via RCB/CCB, while city areas register via MCR Union Councils.",
              "All 25 Nikah Nama columns—including Haq Mehr and Columns 13–19—must be accurately filled before signing.",
            ],
          }}
        />

        {/* Verified Rawalpindi Providers */}
        <section
          id="providers"
          aria-labelledby="providers-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Rawalpindi Registrars
                </span>
                <h2
                  id="providers-heading"
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Verified Nikah Khawans in Rawalpindi
                </h2>
              </div>
              <Link
                href="/traditional-nikah#providers"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent-ink"
              >
                <span>View all Pakistan cities</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8">
              <Suspense
                fallback={
                  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-72 animate-pulse rounded-2xl border border-brand-border bg-brand-surface"
                      />
                    ))}
                  </div>
                }
              >
                <RawalpindiProvidersSection />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Rawalpindi Venues & Areas */}
        <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Across Rawalpindi & Twin Cities
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Ceremonies Across Bahria Town, DHA, Chaklala &amp; Saddar
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {VENUE_FORMATS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-brand-border bg-brand-bg p-6 shadow-xs"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                Areas Covered in Rawalpindi
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {RAWALPINDI_AREAS.map((area) => (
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

        {/* Step-by-Step Process */}
        <section id="process" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                RCB, CCB & MCR Registration
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                How Traditional Nikah & Registration Works in Rawalpindi
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RAWALPINDI_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-5 shadow-xs"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-ink-on-dark">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-base font-bold text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-brand-ink-secondary sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Checklist & Cross-Links */}
        <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-5 w-5 text-brand-primary" />
                <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
                  Checklist for Your Rawalpindi Nikah
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs or NICOPs of both bride and groom (18+ years).",
                  "Original CNICs of two adult Muslim witnesses attending in Rawalpindi.",
                  "Agreed Haq Mehr terms and clarity on Nikah Nama Columns 13–19.",
                  "Divorce Certificate or Death Certificate if previously married.",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-brand-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-bg p-6 sm:p-8 lg:col-span-5">
              <div>
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Explore Related Services & Cities
                </h2>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Need legal office registration in Rawalpindi or a Nikah Khawan
                  in Islamabad or Lahore?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/court-marriage/rawalpindi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Rawalpindi</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/traditional-nikah/islamabad"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Nikah Khawan in Islamabad</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/traditional-nikah/lahore"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Nikah Khawan in Lahore</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/online-nikah"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Online Nikah for Overseas Families</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Traditional Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={RAWALPINDI_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
