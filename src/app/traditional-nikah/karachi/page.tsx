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
  title: "Nikah Khawan in Karachi — Qazi for Home & Masjid Nikah",
  description:
    "Hire a verified, TMC & Clifton Cantonment Board registered Nikah Khawan in Karachi for home, masjid, or marquee Nikah ceremonies across DHA, Clifton, Gulshan, PECHS, and North Nazimabad.",
  path: "/traditional-nikah/karachi",
  keywords: [
    "Nikah Khawan in Karachi",
    "Nikah Registrar Karachi",
    "Traditional Nikah Karachi",
    "Nikah Khawan DHA Clifton Karachi",
    "Nikah Khawan Gulshan PECHS North Nazimabad",
  ],
});

const KARACHI_AREAS = [
  "DHA Phases 1–8",
  "Clifton Blocks 1–9",
  "PECHS & Bahadurabad",
  "Gulshan-e-Iqbal & Gulistan-e-Jauhar",
  "North Nazimabad & Federal B Area",
  "Malir Cantt & Shahrah-e-Faisal",
  "KDA Scheme 1 & Karsaz",
  "Bahria Town Karachi",
];

const VENUE_FORMATS = [
  {
    icon: Home,
    title: "Home & Apartment Gatherings",
    description:
      "Punctual Nikah Khawans for intimate family ceremonies in Clifton, PECHS, and North Nazimabad, keeping elders comfortable.",
  },
  {
    icon: Landmark,
    title: "Masjid Nikah Across Karachi",
    description:
      "Sunnah-compliant Nikah ceremonies in neighborhood masajid including Masjid-e-Tooba, Sultan Masjid, and local jamia mosques.",
  },
  {
    icon: Building2,
    title: "Evening Marquees & Lawn Venues",
    description:
      "Seasoned scholars accustomed to Karachi's evening banquet schedules along Shahrah-e-Faisal, Karsaz, and Sea View.",
  },
];

const KARACHI_STEPS = [
  {
    step: "01",
    title: "Select a Karachi Nikah Khawan",
    detail:
      "Pick a verified registrar near your venue—DHA, Clifton, Gulshan, or Malir Cantt—and confirm availability via Call or WhatsApp.",
  },
  {
    step: "02",
    title: "Confirm 18+ CNICs & Haq Mehr",
    detail:
      "Under Sindh law, both bride and groom must be 18+. Share CNIC copies beforehand so the Nikah Nama is prepared error-free.",
  },
  {
    step: "03",
    title: "Conduct Khutbah & Ijab-o-Qubool",
    detail:
      "Your Nikah Khawan conducts the sermon in Urdu, English, or Arabic, confirms mutual consent, and completes all witness signatures.",
  },
  {
    step: "04",
    title: "TMC or CBC Register Entry",
    detail:
      "The signed Nikah Nama is logged with your Karachi Town Municipal Corporation (TMC) or Clifton Cantonment Board for NADRA MRC.",
  },
];

const KARACHI_FAQS = [
  {
    question: "Which Karachi neighborhoods do your Nikah Khawans serve?",
    answer:
      "Our listed Nikah Khawans travel across DHA Phases 1–8, Clifton, PECHS, Bahadurabad, Gulshan-e-Iqbal, Gulistan-e-Jauhar, North Nazimabad, Federal B Area, Malir Cantt, and Bahria Town Karachi.",
  },
  {
    question: "What is the minimum age for Nikah in Karachi (Sindh)?",
    answer:
      "Under the Sindh Child Marriage Restraint Act, both the bride and groom must be at least 18 years old with valid original CNICs or NICOPs.",
  },
  {
    question: "How is a Traditional Nikah registered in Clifton & DHA Karachi?",
    answer:
      "Marriages in Clifton and DHA fall under Clifton Cantonment Board (CBC) or relevant Karachi Town Municipal Corporation (TMC) Union Councils. Your Nikah Khawan registers the Nikah Nama in the appropriate government register so you can obtain your NADRA MRC.",
  },
  {
    question: "Can the Nikah Khawan accommodate late-evening Karachi wedding timings?",
    answer:
      "Yes. Karachi Nikah Khawans on our platform regularly conduct evening ceremonies at banquet halls and marquees, coordinating directly with your event timeline.",
  },
  {
    question: "Can we request a bilingual Urdu and English Nikah Khutbah in Karachi?",
    answer:
      "Yes. Many Karachi Nikah Khawans listed on BookMyNikah deliver the Nikah sermon and explain the marriage vows in both Urdu and English for local and overseas guests.",
  },
  {
    question: "How do we get a NADRA MRC after a Traditional Nikah in Karachi?",
    answer:
      "Once your Nikah Khawan enters the signed Nikah Nama into the Karachi TMC Union Council or Clifton Cantonment Board (CBC) register, submit copies at that office to collect your computerized NADRA MRC.",
  },
];

async function KarachiProvidersSection() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Karachi");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Karachi"
      hideCityFilter
    />
  );
}

export default function TraditionalNikahKarachiPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Karachi", path: "/traditional-nikah/karachi" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan & Traditional Nikah Services in Karachi",
      serviceType: "In-Person Traditional Nikah Ceremony",
      areaServed: { "@type": "City", name: "Karachi" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/traditional-nikah/karachi`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: KARACHI_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan and Register a Nikah in Karachi",
      description:
        "Step-by-step process to book a verified Nikah Khawan in Karachi and register your Nikah Nama with TMC or CBC under Sindh law.",
      steps: KARACHI_STEPS.map((s) => ({ name: s.title, text: s.detail })),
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
            { label: "Karachi" },
          ]}
          badge="Karachi Traditional Nikah"
          title="Nikah Khawan & Qazi in Karachi"
          description="Connect with licensed, TMC & Cantonment Board registered Nikah Khawans in Karachi for dignified in-person ceremonies across DHA, Clifton, PECHS, Gulshan, and North Nazimabad."
          imageSrc="/images/traditional-karachi.webp"
          imageAlt="Evening Traditional Nikah ceremony in a Karachi courtyard marquee"
          primaryCta={{ label: "Book Karachi Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "Karachi Nikah Process", href: "#process" }}
        />

        <TraditionalVenueCards city="Karachi" />

        {/* AEO Quick Summary & Sindh Rules */}
        <AeoSummaryTable
          headingId="karachi-nikah-summary"
          eyebrow="Karachi Nikah At a Glance"
          title="Traditional Nikah & Registration Rules in Karachi"
          directAnswer="A Traditional Nikah in Karachi is conducted by a licensed Nikah Khawan at your home, masjid, or marquee. Under Sindh law, both partners must be at least 18 years old with valid CNICs. Once signed before two adult witnesses, your Nikah Nama is entered into the TMC or Clifton Cantonment Board register."
          rows={[
            { label: "Venue Options", value: "Home, Masjid, Banquet Hall, or Lawn Marquee" },
            { label: "Registration Authority", value: "Karachi Town Municipal Corporation (TMC) UC or Clifton Cantonment Board (CBC)" },
            { label: "Minimum Age (Sindh)", value: "Strictly 18+ years for both bride and groom" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "NADRA MRC Eligibility", value: "Yes — issued after TMC / CBC register entry" },
          ]}
          regulationNote={{
            lawName: "Sindh Provincial Law",
            title: "Sindh & Karachi Nikah Regulations",
            details: [
              "Strictly regulated by the Sindh Child Marriage Restraint Act 2013 and MFLO 1961—both bride and groom must be 18 or older.",
              "Original valid CNICs or NICOPs are mandatory for age verification before the Nikah Khawan conducts the ceremony.",
              "DHA and Clifton residents register under Clifton Cantonment Board (CBC) or their respective Karachi TMC Union Council.",
            ],
          }}
        />

        {/* Verified Karachi Providers */}
        <section
          id="providers"
          aria-labelledby="providers-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Karachi Registrars
                </span>
                <h2
                  id="providers-heading"
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Verified Nikah Khawans in Karachi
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
                <KarachiProvidersSection />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Karachi Venues & Areas */}
        <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Across Karachi
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Ceremonies Across DHA, Clifton, PECHS &amp; Gulshan Karachi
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
                Neighborhoods Covered in Karachi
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

        {/* Step-by-Step Karachi Process */}
        <section id="process" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Sindh Nikah Nama & MRC
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                How Traditional Nikah & Registration Works in Karachi
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {KARACHI_STEPS.map((item) => (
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
                  Checklist for Your Karachi Nikah
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs or NICOPs of both bride and groom (strictly 18+ in Sindh).",
                  "Original CNICs of two adult Muslim witnesses present at the Karachi ceremony.",
                  "Agreed Haq Mehr terms and clear consent on Nikah Nama Columns 13–19.",
                  "Official Divorce Certificate or Death Certificate if previously married.",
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
                  Need legal office registration in Karachi or a Nikah Khawan in
                  another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/court-marriage/karachi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Karachi</span>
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
                  <Link
                    href="/resources/documents-required-for-nikah-in-karachi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Karachi Nikah Documents Checklist (2027)</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/resources/urgent-same-day-nikah-karachi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Urgent Same-Day Nikah in Karachi</span>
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
              Karachi Traditional Nikah FAQs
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
