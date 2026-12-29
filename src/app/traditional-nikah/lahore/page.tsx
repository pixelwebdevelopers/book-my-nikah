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
  title: "Nikah Khawan in Lahore — Qazi for Home & Masjid Nikah",
  description:
    "Book a licensed, Union Council & LCB registered Nikah Khawan in Lahore for your home, masjid, or marquee Nikah across DHA, Gulberg, Model Town, Johar Town, Cantt, and Bahria Town.",
  path: "/traditional-nikah/lahore",
  keywords: [
    "Nikah Khawan in Lahore",
    "Nikah Registrar Lahore",
    "Traditional Nikah Lahore",
    "Nikah Khawan DHA Lahore",
    "Nikah Khawan Gulberg Johar Town Bahria Town",
  ],
});

const LAHORE_AREAS = [
  "DHA Phases 1–8",
  "Gulberg I, II & III",
  "Model Town & Garden Town",
  "Johar Town & Wapda Town",
  "Lahore Cantt & Cavalry Ground",
  "Bahria Town & Lake City",
  "Walled City & Badshahi Mosque",
  "Valencia & PCSIR",
];

const VENUE_FORMATS = [
  {
    icon: Home,
    title: "Home & Lawn Ceremonies in Lahore",
    description:
      "From Model Town ancestral homes to DHA Phase 6 residences, our Nikah Khawans arrive on schedule and coordinate smoothly with elders.",
  },
  {
    icon: Landmark,
    title: "Masjid & Badshahi Vicinity Nikah",
    description:
      "Traditional Sunnah-style Nikah ceremonies at sector masajid or near iconic Lahore mosques with complete register documentation.",
  },
  {
    icon: Building2,
    title: "Bedian Road & Marquee Venues",
    description:
      "Experienced scholars familiar with Bedian Road farmhouses, Raiwind Road marquees, and Gulberg banquet halls, offering Urdu/English khutbahs.",
  },
];

const LAHORE_STEPS = [
  {
    step: "01",
    title: "Choose Your Lahore Nikah Khawan",
    detail:
      "Review verified scholars serving DHA, Cantt, Gulberg, or Bahria Town and confirm your date directly via Call or WhatsApp.",
  },
  {
    step: "02",
    title: "Prepare Punjab Nikah Nama Details",
    detail:
      "Send CNICs of the bride, groom, and two adult witnesses beforehand so Columns 13–19 and Haq Mehr terms are accurately drafted.",
  },
  {
    step: "03",
    title: "In-Person Khutbah & Signing",
    detail:
      "Your Nikah Khawan recites the Khutbah-e-Nikah, verifies free consent, and records signatures on the official four-part Nikah Nama.",
  },
  {
    step: "04",
    title: "Lahore UC or LCB Registration",
    detail:
      "The signed record is entered in the relevant Lahore Union Council or Lahore Cantonment Board (LCB) register for your NADRA MRC.",
  },
];

const LAHORE_FAQS = [
  {
    question: "Which areas of Lahore do your Nikah Khawans cover?",
    answer:
      "Verified Nikah Khawans on Book My Nikah cover DHA Phases 1–8, Gulberg, Model Town, Johar Town, Wapda Town, Bahria Town, Cantt, Cavalry Ground, Bedian Road farmhouses, and central Lahore.",
  },
  {
    question: "How is a Nikah registered in Lahore Cantt vs. Lahore Union Councils?",
    answer:
      "Areas under Lahore Cantonment Board (LCB) or Walton Cantonment follow Cantonment Board marriage registration, while city neighborhoods register through their respective Metropolitan Corporation Lahore (MCL) Union Council. Your Nikah Khawan guides you to the exact ward office.",
  },
  {
    question: "Can we request an English-translated Nikah Khutbah in Lahore?",
    answer:
      "Yes. Several Lahore-based Nikah Khawans on our platform deliver bilingual Urdu and English sermons, which is especially helpful when overseas relatives attend.",
  },
  {
    question: "How early should we book a Nikah Khawan in Lahore?",
    answer:
      "During peak winter wedding months (November to February), we recommend booking at least 1–2 weeks in advance. Urgent same-day or next-day requests can also be coordinated directly via WhatsApp.",
  },
  {
    question: "How do I verify a Lahore Nikah Khawan's Union Council license?",
    answer:
      "Ask your Nikah Khawan for their MCL Union Council or LCB license number and ward name, and confirm they carry a serially numbered bound Form II Nikah register rather than loose printouts.",
  },
  {
    question: "What documents are required for a Traditional Nikah in Lahore?",
    answer:
      "You need original valid CNICs of the bride and groom (18+), original CNICs of two adult Muslim witnesses, agreed Haq Mehr details, and an official Divorce or Death Certificate if either partner was previously married.",
  },
];

async function LahoreProvidersSection() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Lahore");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Lahore"
      hideCityFilter
    />
  );
}

export default function TraditionalNikahLahorePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Lahore", path: "/traditional-nikah/lahore" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan & Traditional Nikah Services in Lahore",
      serviceType: "In-Person Traditional Nikah Ceremony",
      areaServed: { "@type": "City", name: "Lahore" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/traditional-nikah/lahore`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LAHORE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan and Register a Nikah in Lahore",
      description:
        "Step-by-step process to book a verified Nikah Khawan in Lahore and register your Nikah Nama with MCL or LCB for a NADRA MRC.",
      steps: LAHORE_STEPS.map((s) => ({ name: s.title, text: s.detail })),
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
            { label: "Lahore" },
          ]}
          badge="Lahore Traditional Nikah"
          title="Nikah Khawan & Qazi in Lahore"
          description="Book a Union Council or Cantonment Board registered Nikah Khawan in Lahore for home, masjid, or marquee ceremonies across DHA, Gulberg, Model Town, Johar Town, and Bahria Town."
          imageSrc="/images/traditional-lahore.webp"
          imageAlt="Traditional Pakistani Nikah ceremony in a sunlit Lahore garden courtyard"
          primaryCta={{ label: "Book Lahore Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "Lahore Nikah Process", href: "#process" }}
        />

        <TraditionalVenueCards city="Lahore" />

        {/* AEO Quick Summary & Punjab Rules */}
        <AeoSummaryTable
          headingId="lahore-nikah-summary"
          eyebrow="Lahore Nikah At a Glance"
          title="Traditional Nikah & Registration Rules in Lahore"
          directAnswer="A Traditional Nikah in Lahore is conducted by a Union Council or Cantonment Board licensed Nikah Khawan at your home, masjid, or marquee. After reciting the Khutbah and recording Ijab-o-Qubool with two adult witnesses, the four-part Punjab Nikah Nama is entered into the MCL or LCB register for your NADRA MRC."
          rows={[
            { label: "Venue Options", value: "Home, Masjid, Shadi Hall, or Farmhouse" },
            { label: "Registration Authority", value: "Metropolitan Corporation Lahore (MCL) UC or Lahore Cantonment Board (LCB)" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC / NICOP" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "NADRA MRC Eligibility", value: "Yes — issued after Union Council / LCB register entry" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Punjab & Lahore Nikah Regulations",
            details: [
              "Governed by the Muslim Family Laws Ordinance (MFLO) 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "All 25 columns of the Punjab Nikah Nama—including Haq Mehr and Columns 13–19—must be completed cleanly without blank cancellations.",
              "Cantt areas (including Walton & Lahore Cantt) register via LCB, while city neighborhoods register via MCL Union Councils.",
            ],
          }}
        />

        {/* Verified Lahore Providers */}
        <section
          id="providers"
          aria-labelledby="providers-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Lahore Registrars
                </span>
                <h2
                  id="providers-heading"
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Verified Nikah Khawans in Lahore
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
                <LahoreProvidersSection />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Lahore Venues & Areas */}
        <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Across Greater Lahore
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Ceremonies Across DHA, Gulberg, Model Town &amp; Bahria Town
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
                Neighborhoods Covered in Lahore
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {LAHORE_AREAS.map((area) => (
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

        {/* Step-by-Step Lahore Process */}
        <section id="process" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Punjab Nikah Nama & MRC
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                How Traditional Nikah & Registration Works in Lahore
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LAHORE_STEPS.map((item) => (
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

        {/* Related Services & Sibling Cities */}
        <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-5 w-5 text-brand-primary" />
                <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
                  Checklist for Your Lahore Nikah
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs or NICOPs of both bride and groom (18+ years).",
                  "Original CNICs of two adult Muslim witnesses present at the Lahore venue.",
                  "Agreed Haq Mehr amount and clarity on Nikah Nama Columns 13–19.",
                  "Previous Divorce Certificate or Death Certificate if applicable.",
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
                  Explore Other Cities & Services
                </h2>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Looking for legal office registration in Lahore or a Nikah
                  Khawan in another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/court-marriage/lahore"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Lahore</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/traditional-nikah/karachi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Nikah Khawan in Karachi</span>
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
              Lahore Traditional Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={LAHORE_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
