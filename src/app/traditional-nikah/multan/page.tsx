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
  title: "Nikah Khawan in Multan — Qazi for Home & Masjid Nikah",
  description:
    "Book a licensed, Union Council & Multan Cantonment Board registered Nikah Khawan in Multan for home, masjid, or marquee Nikah ceremonies across Cantt, Gulgasht, Bosan Road, Model Town, and DHA Multan.",
  path: "/traditional-nikah/multan",
  keywords: [
    "Nikah Khawan in Multan",
    "Nikah Registrar Multan",
    "Traditional Nikah Multan",
    "Nikah Khawan Cantt Gulgasht Bosan Road",
    "Nikah Khawan DHA Multan Model Town",
  ],
});

const MULTAN_AREAS = [
  "Multan Cantt",
  "Gulgasht Colony & Bosan Road",
  "Model Town & New Multan",
  "DHA Multan",
  "Wapda Town & Buch Villas",
  "Shah Rukn-e-Alam Colony",
  "Northern Bypass Marquees",
  "Abdali Road & Hussain Agahi",
];

const VENUE_FORMATS = [
  {
    icon: Home,
    title: "Home & Courtyard Ceremonies",
    description:
      "Warm, unhurried Nikah ceremonies at family homes in Multan Cantt, Gulgasht Colony, Model Town, and Buch Villas.",
  },
  {
    icon: Landmark,
    title: "Masjid Nikah Across Multan",
    description:
      "Sunnah-style mosque Nikah ceremonies conducted respectfully with immediate Punjab Nikah Nama documentation.",
  },
  {
    icon: Building2,
    title: "Bosan Road & DHA Marquees",
    description:
      "Experienced scholars serving banquet halls and marquees along Bosan Road, Northern Bypass, and DHA Multan.",
  },
];

const MULTAN_STEPS = [
  {
    step: "01",
    title: "Select Your Multan Nikah Khawan",
    detail:
      "Browse verified registrars serving Multan Cantt, Gulgasht, DHA, or Bosan Road and confirm your ceremony time.",
  },
  {
    step: "02",
    title: "Verify CNICs & Haq Mehr",
    detail:
      "Share CNICs of the bride, groom, and two adult witnesses beforehand so the Nikah Nama columns are prepared cleanly.",
  },
  {
    step: "03",
    title: "Khutbah & Ijab-o-Qubool",
    detail:
      "Your Nikah Khawan conducts the ceremony in Urdu, Arabic, Saraiki, or English and completes all signatures.",
  },
  {
    step: "04",
    title: "Multan UC or MCB Registration",
    detail:
      "The signed Nikah Nama is recorded in the Metropolitan Corporation Multan Union Council or Multan Cantonment Board (MCB) register.",
  },
];

const MULTAN_FAQS = [
  {
    question: "Which areas of Multan do your Nikah Khawans cover?",
    answer:
      "Verified Nikah Khawans cover Multan Cantt, Gulgasht Colony, Bosan Road, Model Town, New Multan, DHA Multan, Wapda Town, Buch Villas, and Northern Bypass marquee venues.",
  },
  {
    question: "How is a Nikah registered in Multan Cantt vs. City areas?",
    answer:
      "Cantonment areas register through the Multan Cantonment Board (MCB), while city neighborhoods register through Metropolitan Corporation Multan Union Councils. Your Nikah Khawan ensures proper entry for your NADRA MRC.",
  },
  {
    question: "Can the Nikah Khutbah be delivered in Urdu, Saraiki, or English?",
    answer:
      "Yes. Listed Nikah Khawans in Multan can conduct the Khutbah and explain the vows in Urdu, Arabic, and English (or Saraiki for family elders) upon request.",
  },
  {
    question: "Do Multan Nikah Khawans travel to DHA Multan and Buch Villas?",
    answer:
      "Yes, verified scholars on Book My Nikah travel across DHA Multan, Buch Villas, and Wapda Town for both daytime and evening ceremonies.",
  },
  {
    question: "What documents are required for a Traditional Nikah in Multan?",
    answer:
      "You need original valid CNICs of both bride and groom (18+), original CNICs of two adult Muslim witnesses, agreed Haq Mehr terms, and a Divorce or Death Certificate if previously married.",
  },
  {
    question: "How long does NADRA MRC issuance take in Multan after Nikah?",
    answer:
      "Once your Nikah Nama is entered into the Multan Cantonment Board (MCB) or Metropolitan Corporation Multan Union Council register, the computerized NADRA MRC is typically ready within 3 to 7 working days.",
  },
];

async function MultanProvidersSection() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Multan");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Multan"
      hideCityFilter
    />
  );
}

export default function TraditionalNikahMultanPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Multan", path: "/traditional-nikah/multan" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan & Traditional Nikah Services in Multan",
      serviceType: "In-Person Traditional Nikah Ceremony",
      areaServed: { "@type": "City", name: "Multan" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/traditional-nikah/multan`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MULTAN_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan and Register a Nikah in Multan",
      description:
        "Step-by-step process to book a verified Nikah Khawan in Multan and register your Nikah Nama with MCB or the Multan Union Council.",
      steps: MULTAN_STEPS.map((s) => ({ name: s.title, text: s.detail })),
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
            { label: "Multan" },
          ]}
          badge="Multan Traditional Nikah"
          title="Nikah Khawan & Qazi in Multan"
          description="Book a Union Council or Cantonment Board registered Nikah Khawan in Multan for home, masjid, or marquee ceremonies across Multan Cantt, Gulgasht, Bosan Road, Model Town, and DHA Multan."
          imageSrc="/images/traditional-lahore.webp"
          imageAlt="Traditional Pakistani Nikah ceremony in a heritage-inspired Multan courtyard"
          primaryCta={{
            label: "Book Multan Nikah Khawan",
            href: "#providers",
          }}
          secondaryCta={{ label: "Multan Nikah Process", href: "#process" }}
        />

        <TraditionalVenueCards city="Multan" />

        {/* AEO Quick Summary & Punjab/MCB Rules */}
        <AeoSummaryTable
          headingId="multan-nikah-summary"
          eyebrow="Multan Nikah At a Glance"
          title="Traditional Nikah & Registration Rules in Multan"
          directAnswer="A Traditional Nikah in Multan is conducted by a Union Council or Cantonment Board licensed Nikah Khawan at your home, masjid, or marquee in Multan Cantt, Gulgasht, Bosan Road, or DHA Multan. Once signed before two adult witnesses, the Punjab Nikah Nama is entered into the MCB or Multan UC register."
          rows={[
            { label: "Venue Options", value: "Home, Masjid, Marquee, or Farmhouse" },
            { label: "Registration Authority", value: "Multan Cantonment Board (MCB) or Metropolitan Corporation Multan UC" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC / NICOP" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "NADRA MRC Eligibility", value: "Yes — issued after MCB / Union Council entry" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Multan & Punjab Nikah Regulations",
            details: [
              "Governed by MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "Multan Cantt ceremonies register through Multan Cantonment Board (MCB), while city venues register through Metropolitan Corporation Multan UCs.",
              "Accurate entry of Haq Mehr and Columns 13–19 on the 4-part Punjab Nikah Nama ensures smooth NADRA MRC issuance.",
            ],
          }}
        />

        {/* Verified Multan Providers */}
        <section
          id="providers"
          aria-labelledby="providers-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Multan Registrars
                </span>
                <h2
                  id="providers-heading"
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Verified Nikah Khawans in Multan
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
                <MultanProvidersSection />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Multan Venues & Areas */}
        <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Across Multan
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Ceremonies Across Multan Cantt, Gulgasht &amp; DHA Multan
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
                Neighborhoods Covered in Multan
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {MULTAN_AREAS.map((area) => (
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
                How Traditional Nikah & Registration Works in Multan
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MULTAN_STEPS.map((item) => (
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
                  Checklist for Your Multan Nikah
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs or NICOPs of both bride and groom (18+ years).",
                  "Original CNICs of two adult Muslim witnesses attending in Multan.",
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
                  Looking for legal office registration in Multan or a Nikah
                  Khawan in another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/court-marriage/multan"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Multan</span>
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
                    href="/traditional-nikah/faisalabad"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Nikah Khawan in Faisalabad</span>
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
              Multan Traditional Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MULTAN_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
