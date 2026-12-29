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
  title: "Nikah Khawan in Islamabad — Qazi for Home & Masjid Nikah",
  description:
    "Book an ICT Union Council registered Nikah Khawan in Islamabad for home, Faisal Mosque vicinity, or marquee Nikah ceremonies across F-6, F-7, F-8, F-10, F-11, E-11, DHA, and Bahria Enclave.",
  path: "/traditional-nikah/islamabad",
  keywords: [
    "Nikah Khawan in Islamabad",
    "Nikah Registrar Islamabad",
    "Traditional Nikah Islamabad",
    "Nikah Khawan F-6 F-7 F-8 Islamabad",
    "Faisal Mosque Nikah Khawan",
  ],
});

const ISLAMABAD_SECTORS = [
  "F-6, F-7 & F-8 Sectors",
  "F-10, F-11 & G-11",
  "E-7 & E-11",
  "DHA Islamabad & Bahria Enclave",
  "Bahria Town Phases 1–8",
  "I-8 & Chak Shahzad Farmhouses",
  "Faisal Mosque Vicinity",
  "Gulberg Greens",
];

const VENUE_FORMATS = [
  {
    icon: Home,
    title: "Sector Residences & Farmhouses",
    description:
      "Calm, punctual Nikah Khawans for intimate home ceremonies in F-6, F-7, E-7, and Chak Shahzad farmhouses.",
  },
  {
    icon: Landmark,
    title: "Masjid & Faisal Mosque Vicinity",
    description:
      "Dignified Sunnah-style Nikah ceremonies at sector jamia masajid with complete ICT Union Council register entry.",
  },
  {
    icon: Building2,
    title: "Diplomatic & Bilingual Khutbahs",
    description:
      "Fluent Urdu and English scholars ideal for Islamabad families hosting international guests, plus MoFA-ready paperwork.",
  },
];

const ISLAMABAD_STEPS = [
  {
    step: "01",
    title: "Book Your Islamabad Nikah Khawan",
    detail:
      "Select a verified registrar serving your Islamabad sector, DHA, or Bahria Enclave and confirm directly via Call or WhatsApp.",
  },
  {
    step: "02",
    title: "Verify CNICs & Embassy Needs",
    detail:
      "Share CNICs/passports of the couple and two adult witnesses beforehand—especially helpful if you need English translation or MoFA attestation later.",
  },
  {
    step: "03",
    title: "Bilingual Khutbah & Signing",
    detail:
      "Your Nikah Khawan conducts the ceremony in Urdu, Arabic, or English and completes all four copies of the official Nikah Nama.",
  },
  {
    step: "04",
    title: "ICT Union Council Registration",
    detail:
      "The signed Nikah Nama is entered into the Islamabad Capital Territory (ICT) Union Council register for your NADRA MRC.",
  },
];

const ISLAMABAD_FAQS = [
  {
    question: "Which sectors of Islamabad do your Nikah Khawans cover?",
    answer:
      "Verified Nikah Khawans cover all central Islamabad sectors (F-6, F-7, F-8, F-10, F-11, G-11, E-7, E-11, I-8), Chak Shahzad, Gulberg Greens, DHA Islamabad, and Bahria Enclave.",
  },
  {
    question: "Can we get an English Nikah Khutbah and MoFA-ready documentation?",
    answer:
      "Yes. Many Islamabad Nikah Khawans deliver bilingual Urdu/English sermons and ensure the Urdu Nikah Nama is cleanly filled so you can smoothly apply for NADRA MRC and Ministry of Foreign Affairs (MoFA) attestation.",
  },
  {
    question: "Where is an Islamabad Traditional Nikah registered?",
    answer:
      "Your Nikah Khawan registers the Nikah Nama with the relevant Islamabad Capital Territory (ICT) Union Council or CDA sector office, enabling you to collect your computerized NADRA Marriage Registration Certificate.",
  },
  {
    question: "Do Islamabad Nikah Khawans also travel to Rawalpindi or Bahria Town?",
    answer:
      "Yes, most Islamabad-based Nikah Khawans also serve DHA Islamabad, Bahria Town, and nearby Rawalpindi venues upon confirmation.",
  },
  {
    question: "What documents are needed for a Traditional Nikah in Islamabad?",
    answer:
      "Both partners need original valid CNICs, NICOPs, or passports (18+), two adult Muslim witnesses with original CNICs, agreed Haq Mehr details, and a Divorce or Death Certificate if previously married.",
  },
  {
    question: "How soon can we get a NADRA MRC in Islamabad after the Nikah?",
    answer:
      "After your Nikah Khawan deposits Copy 4 in the ICT Union Council register, the computerized NADRA Marriage Registration Certificate is typically issued within 3 to 7 working days.",
  },
];

async function IslamabadProvidersSection() {
  const providers = await getProvidersByService(
    "TRADITIONAL_NIKAH",
    "Islamabad"
  );
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Islamabad"
      hideCityFilter
    />
  );
}

export default function TraditionalNikahIslamabadPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Islamabad", path: "/traditional-nikah/islamabad" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan & Traditional Nikah Services in Islamabad",
      serviceType: "In-Person Traditional Nikah Ceremony",
      areaServed: { "@type": "City", name: "Islamabad" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/traditional-nikah/islamabad`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ISLAMABAD_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan and Register a Nikah in Islamabad",
      description:
        "Step-by-step process to book a verified Nikah Khawan in Islamabad and register your Nikah Nama with the ICT Union Council.",
      steps: ISLAMABAD_STEPS.map((s) => ({ name: s.title, text: s.detail })),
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
            { label: "Islamabad" },
          ]}
          badge="Islamabad Traditional Nikah"
          title="Nikah Khawan & Qazi in Islamabad"
          description="Book an ICT Union Council registered Nikah Khawan in Islamabad for home, masjid, or marquee ceremonies across F-6, F-7, F-8, F-10, E-11, DHA, and Bahria Enclave."
          imageSrc="/images/traditional-islamabad.webp"
          imageAlt="Daytime Traditional Nikah ceremony in an Islamabad garden pavilion with Margalla Hills in the distance"
          primaryCta={{
            label: "Book Islamabad Nikah Khawan",
            href: "#providers",
          }}
          secondaryCta={{ label: "Islamabad Nikah Process", href: "#process" }}
        />

        <TraditionalVenueCards city="Islamabad" />

        {/* AEO Quick Summary & ICT Rules */}
        <AeoSummaryTable
          headingId="islamabad-nikah-summary"
          eyebrow="Islamabad Nikah At a Glance"
          title="Traditional Nikah & Registration Rules in Islamabad"
          directAnswer="A Traditional Nikah in Islamabad is conducted by an ICT-licensed Nikah Khawan at your sector residence, masjid, or farmhouse. After the Khutbah and signing before two adult witnesses, the Nikah Nama is entered into the Islamabad Capital Territory (ICT) Union Council register for NADRA MRC and MoFA attestation."
          rows={[
            { label: "Venue Options", value: "Sector Residence, Masjid, Farmhouse, or Marquee" },
            { label: "Registration Authority", value: "Islamabad Capital Territory (ICT) Union Council / CDA" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC, NICOP, or Passport" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "Embassy / MoFA Ready", value: "Yes — eligible for NADRA MRC & MoFA attestation" },
          ]}
          regulationNote={{
            lawName: "Federal / ICT Law",
            title: "Islamabad (ICT) Nikah Regulations",
            details: [
              "Governed by the Muslim Family Laws Ordinance (MFLO) 1961 under Islamabad Capital Territory (ICT) jurisdiction.",
              "Foreign nationals or overseas Pakistanis marrying in Islamabad should present valid passports and entry visas/NICOPs.",
              "Once registered with the ICT Union Council and issued a NADRA MRC, documents can be attested by MoFA in Islamabad.",
            ],
          }}
        />

        {/* Verified Islamabad Providers */}
        <section
          id="providers"
          aria-labelledby="providers-heading"
          className="py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Islamabad Registrars
                </span>
                <h2
                  id="providers-heading"
                  className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
                >
                  Verified Nikah Khawans in Islamabad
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
                <IslamabadProvidersSection />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Islamabad Venues & Sectors */}
        <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Capital Territory Coverage
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Ceremonies Across F-6, F-7, F-8, E-11 &amp; DHA Islamabad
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
                Sectors & Areas Covered in Islamabad
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ISLAMABAD_SECTORS.map((area) => (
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

        {/* Step-by-Step Islamabad Process */}
        <section id="process" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                ICT Registration & MRC
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                How Traditional Nikah & Registration Works in Islamabad
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ISLAMABAD_STEPS.map((item) => (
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
                  Checklist for Your Islamabad Nikah
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs, NICOPs, or passports (for foreign nationals) of bride and groom (18+).",
                  "Original CNICs of two adult Muslim witnesses attending in Islamabad.",
                  "Agreed Haq Mehr terms and clear entries for Nikah Nama Columns 13–19.",
                  "Divorce Certificate or Death Certificate if either partner was previously married.",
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
                  Looking for legal office registration in Islamabad or a Nikah
                  Khawan in another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/court-marriage/islamabad"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Islamabad</span>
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
                    href="/traditional-nikah/karachi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Nikah Khawan in Karachi</span>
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
              Islamabad Traditional Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={ISLAMABAD_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
