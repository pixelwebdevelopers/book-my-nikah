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
  title: "Nikah Khawan in Faisalabad — Qazi for Home & Masjid Nikah",
  description:
    "Hire a licensed, Union Council registered Nikah Khawan in Faisalabad for home, masjid, or marquee Nikah ceremonies across D Ground, Peoples Colony, Madina Town, Civil Lines, Canal Road, and Wapda City.",
  path: "/traditional-nikah/faisalabad",
  keywords: [
    "Nikah Khawan in Faisalabad",
    "Nikah Registrar Faisalabad",
    "Traditional Nikah Faisalabad",
    "Nikah Khawan D Ground Peoples Colony",
    "Nikah Khawan Madina Town Canal Road Faisalabad",
  ],
});

const FAISALABAD_AREAS = [
  "D Ground & Peoples Colony",
  "Madina Town & Susan Road",
  "Civil Lines & Kohinoor City",
  "Canal Road & Wapda City",
  "Samanabad & Gulberg Faisalabad",
  "FDA City & Sargodha Road",
  "Jaranwala Road & Satiana Road",
  "Ghulam Muhammad Abad",
];

const VENUE_FORMATS = [
  {
    icon: Home,
    title: "Home Gatherings in Faisalabad",
    description:
      "Respectful, punctual Nikah Khawans for intimate family ceremonies in Peoples Colony, Madina Town, and Civil Lines.",
  },
  {
    icon: Landmark,
    title: "Masjid Nikah Ceremonies",
    description:
      "Sunnah-style mosque Nikah ceremonies across Faisalabad neighborhoods with complete Punjab Nikah Nama documentation.",
  },
  {
    icon: Building2,
    title: "Canal Road & Marquee Venues",
    description:
      "Experienced scholars accustomed to Faisalabad's grand marquee ceremonies along Canal Road, Satiana Road, and Sargodha Road.",
  },
];

const FAISALABAD_STEPS = [
  {
    step: "01",
    title: "Choose Your Faisalabad Registrar",
    detail:
      "Browse verified Nikah Khawans in Faisalabad and confirm your ceremony date and venue directly via Call or WhatsApp.",
  },
  {
    step: "02",
    title: "Prepare Punjab Nikah Nama",
    detail:
      "Share CNICs of the bride, groom, and two adult witnesses beforehand so Haq Mehr and Columns 13–19 are drafted cleanly.",
  },
  {
    step: "03",
    title: "Khutbah & Mutual Consent",
    detail:
      "Your Nikah Khawan conducts the Khutbah-e-Nikah, verifies Ijab-o-Qubool, and completes signatures on all four Nikah Nama copies.",
  },
  {
    step: "04",
    title: "Faisalabad UC Registration",
    detail:
      "The signed Nikah Nama is recorded in the relevant Faisalabad Municipal Corporation Union Council register for your NADRA MRC.",
  },
];

const FAISALABAD_FAQS = [
  {
    question: "Which areas of Faisalabad do your Nikah Khawans cover?",
    answer:
      "Our listed Nikah Khawans serve D Ground, Peoples Colony, Madina Town, Susan Road, Civil Lines, Kohinoor City, Canal Road, Wapda City, FDA City, and marquee corridors across Faisalabad.",
  },
  {
    question: "How is a Traditional Nikah registered in Faisalabad?",
    answer:
      "Your licensed Nikah Khawan enters the signed four-part Punjab Nikah Nama into the local Municipal Corporation Faisalabad Union Council register, allowing you to obtain your computerized NADRA Marriage Registration Certificate (MRC).",
  },
  {
    question: "Can the Nikah sermon be delivered in Urdu and English?",
    answer:
      "Yes. Verified scholars on Book My Nikah can conduct the ceremony in Urdu, Arabic, and English—ideal for families with overseas guests.",
  },
  {
    question: "How far in advance should we book in Faisalabad?",
    answer:
      "We recommend booking 1–2 weeks ahead during peak wedding seasons, though urgent bookings can also be coordinated directly via Call or WhatsApp.",
  },
  {
    question: "What documents are needed for a Traditional Nikah in Faisalabad?",
    answer:
      "You need original valid CNICs of both bride and groom (18+), original CNICs of two adult Muslim witnesses, agreed Haq Mehr terms, and an official Divorce or Death Certificate if previously married.",
  },
  {
    question: "Can we verify a Faisalabad Nikah Khawan's Union Council license?",
    answer:
      "Yes. Every listed Nikah Khawan can share their Municipal Corporation Faisalabad Union Council license number and bound Form II register details before your ceremony.",
  },
];

async function FaisalabadProvidersSection() {
  const providers = await getProvidersByService(
    "TRADITIONAL_NIKAH",
    "Faisalabad"
  );
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Faisalabad"
      hideCityFilter
    />
  );
}

export default function TraditionalNikahFaisalabadPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Faisalabad", path: "/traditional-nikah/faisalabad" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan & Traditional Nikah Services in Faisalabad",
      serviceType: "In-Person Traditional Nikah Ceremony",
      areaServed: { "@type": "City", name: "Faisalabad" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/traditional-nikah/faisalabad`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAISALABAD_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan and Register a Nikah in Faisalabad",
      description:
        "Step-by-step process to book a verified Nikah Khawan in Faisalabad and register your Nikah Nama with the local Union Council.",
      steps: FAISALABAD_STEPS.map((s) => ({ name: s.title, text: s.detail })),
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
            { label: "Faisalabad" },
          ]}
          badge="Faisalabad Traditional Nikah"
          title="Nikah Khawan & Qazi in Faisalabad"
          description="Book a Union Council registered Nikah Khawan in Faisalabad for home, masjid, or marquee ceremonies across D Ground, Peoples Colony, Madina Town, Civil Lines, and Canal Road."
          imageSrc="/images/traditional-faisalabad.webp"
          imageAlt="Traditional Pakistani Nikah ceremony in a candlelit Faisalabad marquee"
          primaryCta={{
            label: "Book Faisalabad Nikah Khawan",
            href: "#providers",
          }}
          secondaryCta={{
            label: "Faisalabad Nikah Process",
            href: "#process",
          }}
        />

        <TraditionalVenueCards city="Faisalabad" />

        {/* AEO Quick Summary & Punjab Rules */}
        <AeoSummaryTable
          headingId="faisalabad-nikah-summary"
          eyebrow="Faisalabad Nikah At a Glance"
          title="Traditional Nikah & Registration Rules in Faisalabad"
          directAnswer="A Traditional Nikah in Faisalabad is conducted by a Union Council licensed Nikah Khawan at your home, masjid, or marquee in D Ground, Peoples Colony, Madina Town, or Canal Road. Following the Khutbah and signing before two adult witnesses, your Punjab Nikah Nama is entered into the Faisalabad UC register."
          rows={[
            { label: "Venue Options", value: "Home, Masjid, Banquet Hall, or Canal Road Marquee" },
            { label: "Registration Authority", value: "Municipal Corporation Faisalabad (MCF) Union Council" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC / NICOP" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "NADRA MRC Eligibility", value: "Yes — issued after Faisalabad Union Council entry" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Faisalabad & Punjab Nikah Regulations",
            details: [
              "Governed by MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "All 25 columns of the Punjab Nikah Nama—especially Haq Mehr and Columns 13–19—must be filled clearly before witness signing.",
              "Your Nikah Khawan enters the signed record in the relevant Faisalabad Union Council register for NADRA MRC.",
            ],
          }}
        />

        {/* Verified Faisalabad Providers */}
        <section
          id="providers"
          aria-labelledby="providers-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Faisalabad Registrars
                </span>
                <h2
                  id="providers-heading"
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Verified Nikah Khawans in Faisalabad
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
                <FaisalabadProvidersSection />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Faisalabad Venues & Areas */}
        <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Across Faisalabad
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Ceremonies Across D Ground, Peoples Colony &amp; Canal Road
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
                Neighborhoods Covered in Faisalabad
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {FAISALABAD_AREAS.map((area) => (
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
                Punjab Nikah Nama & MRC
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                How Traditional Nikah & Registration Works in Faisalabad
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FAISALABAD_STEPS.map((item) => (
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
                  Checklist for Your Faisalabad Nikah
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs or NICOPs of both bride and groom (18+ years).",
                  "Original CNICs of two adult Muslim witnesses attending in Faisalabad.",
                  "Agreed Haq Mehr amount and clarity on Nikah Nama Columns 13–19.",
                  "Divorce Certificate or Death Certificate if applicable.",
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
                  Looking for legal office registration in Faisalabad or a Nikah
                  Khawan in another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/court-marriage/faisalabad"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Faisalabad</span>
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
                    href="/traditional-nikah/multan"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Nikah Khawan in Multan</span>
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
              Faisalabad Traditional Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={FAISALABAD_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
