import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe, Home, MapPin, Scale } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, buildHowToSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { CityServiceProvidersSection } from "@/components/cities/CityServiceProvidersSection";
import { TraditionalVenueCards } from "@/components/services/TraditionalVenueCards";
import { CitySeoDeepDive } from "@/components/cities/CitySeoDeepDive";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Nikah Registration & Nikah Khawan in Islamabad — Online & Court Marriage",
  description:
    "Book registered Nikah Khawan services in Islamabad for Traditional Nikah, Online Nikah, and Court Marriage across F-6, F-7, F-8, F-10, E-11, DHA, and Bahria Enclave.",
  path: "/islamabad",
  keywords: [
    "Nikah Khawan in Islamabad",
    "Nikah services Islamabad",
    "Court Marriage in Islamabad",
    "Online Nikah Islamabad",
    "ICT marriage registration MoFA Islamabad",
  ],
});

const ISLAMABAD_SECTORS = [
  "F-6, F-7 & F-8 Sectors",
  "F-10, F-11 & G-11",
  "E-7 & E-11",
  "Blue Area & Diplomatic Enclave",
  "DHA Islamabad",
  "Bahria Enclave & Bahria Town",
  "Chak Shahzad Farmhouses",
  "Faisal Mosque Vicinity",
];

const ISLAMABAD_PROCESS = [
  {
    step: "01",
    title: "Select Service & Islamabad Sector",
    detail:
      "Choose Traditional Nikah, Online Nikah, or Court Marriage and connect with an ICT-licensed registrar serving F-6, F-7, F-8, E-11, or DHA.",
  },
  {
    step: "02",
    title: "Pre-Verify CNICs / Passports",
    detail:
      "Share CNICs or passports of the couple and two adult witnesses beforehand—ensuring exact spelling for future MoFA & embassy attestation.",
  },
  {
    step: "03",
    title: "Bilingual Khutbah & Signing",
    detail:
      "Your Nikah Khawan conducts the ceremony in Urdu, Arabic, or English and completes all four copies of the official Nikah Nama.",
  },
  {
    step: "04",
    title: "ICT Union Council & MoFA Ready",
    detail:
      "The signed Nikah Nama is entered into the Islamabad Capital Territory (ICT) register for NADRA MRC and optional MoFA attestation.",
  },
];

const ISLAMABAD_FAQS = [
  {
    question: "What Nikah services are available in Islamabad on BookMyNikah?",
    answer:
      "Families in Islamabad can book ICT-licensed Nikah Khawans for Traditional Nikah (home, masjid, marquee), Online Nikah via Google Meet/Zoom, and same-day Court Marriage chambers in F-8 Markaz, Blue Area, and G-10.",
  },
  {
    question: "Are Islamabad marriage documents eligible for MoFA & Embassy attestation?",
    answer:
      "Yes. Marriages registered with Islamabad Capital Territory (ICT) Union Councils yield computerized NADRA MRCs eligible for Ministry of Foreign Affairs (MoFA) attestation in Islamabad.",
  },
  {
    question: "Do Islamabad Nikah Khawans deliver bilingual English/Urdu Khutbahs?",
    answer:
      "Yes. Several verified scholars in Islamabad deliver bilingual Urdu and English Nikah sermons for local and international guests.",
  },
  {
    question: "Which sectors of Islamabad are covered by your Nikah Khawans?",
    answer:
      "Verified Nikah Khawans serve F-6, F-7, F-8, F-10, F-11, G-11, E-7, E-11, Chak Shahzad, Gulberg Greens, DHA Islamabad, and Bahria Enclave.",
  },
  {
    question: "Can a foreign national marry a Pakistani citizen in Islamabad?",
    answer:
      "Yes. With a valid passport, valid Pakistani visa, Single Status / Embassy NOC (where required), and two adult Muslim witnesses, the marriage can be registered in Islamabad.",
  },
  {
    question: "How long does Court Marriage take in F-8 Markaz or Blue Area Islamabad?",
    answer:
      "With valid 18+ CNICs or passports and two witnesses present, same-day Court Marriage registration in Islamabad chambers typically takes 1 to 2 hours.",
  },
];

export default function IslamabadCityHubPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Islamabad", path: "/islamabad" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan, Online Nikah & Court Marriage in Islamabad",
      areaServed: { "@type": "City", name: "Islamabad" },
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/islamabad`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ISLAMABAD_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan & Register a Marriage in Islamabad",
      description:
        "Four steps to book an ICT-licensed Nikah Khawan and register a marriage in Islamabad.",
      steps: ISLAMABAD_PROCESS.map((s) => ({ name: s.title, text: s.detail })),
    }),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Islamabad" }]}
          badge="Islamabad · ICT & MoFA Ready"
          title="Nikah Khawan & Nikah Registration in Islamabad"
          description="Connect directly with ICT-licensed Nikah Khawans in Islamabad for Traditional Nikah, Online Nikah, and Court Marriage across F-6, F-7, F-8, F-10, E-11, DHA, and Bahria Enclave."
          imageSrc="/images/city-islamabad.webp"
          imageAlt="Shah Faisal Mosque in Islamabad representing verified Nikah services in Islamabad"
          primaryCta={{
            label: "Book Islamabad Nikah Khawan",
            href: "#providers",
          }}
          secondaryCta={{
            label: "Explore Islamabad Services",
            href: "#services",
          }}
        />

        <AeoSummaryTable
          headingId="islamabad-hub-summary"
          eyebrow="Islamabad Overview"
          title="Marriage Registration & Nikah Services in Islamabad"
          directAnswer="BookMyNikah connects families in Islamabad with ICT Union Council licensed Nikah Khawans for Traditional Nikah ceremonies, discreet Court Marriage chambers in F-8 and Blue Area, and Online Nikah for overseas spouses—with NADRA MRC and MoFA attestation readiness."
          rows={[
            { label: "Services Available", value: "Traditional Nikah, Online Nikah & Court Marriage" },
            { label: "Key Sectors", value: "F-6, F-7, F-8, F-10, E-11, DHA, Bahria Enclave" },
            { label: "Registration Body", value: "Islamabad Capital Territory (ICT) Union Councils" },
            { label: "Embassy / MoFA Ready", value: "Yes — NADRA MRC & MoFA HQ in Islamabad" },
          ]}
          regulationNote={{
            lawName: "Federal / ICT Law",
            title: "Islamabad (ICT) Regulations",
            details: [
              "Governed by MFLO 1961 within Islamabad Capital Territory (ICT) Union Council jurisdiction.",
              "Foreign nationals and overseas Pakistanis should present valid passports and visa/NICOP verification.",
            ],
          }}
        />

        <TraditionalVenueCards city="Islamabad" />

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
          <CityServiceProvidersSection city="Islamabad" />
        </Suspense>

        <section
          id="services"
          className="border-t border-brand-border bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Nikah Pathways in Islamabad
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <Link
                href="/traditional-nikah/islamabad"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Home className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Traditional Nikah in Islamabad
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Sector home, masjid, and farmhouse ceremonies across F-6,
                  F-7, F-8, E-11, and DHA Islamabad.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Islamabad Traditional Nikah{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/online-nikah"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Globe className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Online Nikah (Islamabad &amp; Overseas)
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Remote video Nikah via Google Meet or Zoom with Wakeel proxy
                  and ICT Union Council registration.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Online Nikah <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/court-marriage/islamabad"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Scale className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Court Marriage in Islamabad
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Same-day private legal marriage registration in F-8 Markaz,
                  Blue Area, and G-10.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Islamabad Court Marriage{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                Islamabad Sectors Covered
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

        <CitySeoDeepDive
          city="Islamabad"
          processTitle="How Nikah Booking & Registration Works in Islamabad"
          processSteps={ISLAMABAD_PROCESS}
          venueTitle="Islamabad Ceremony Settings & Registration Authorities"
          venueRows={[
            {
              venueType: "Sector Home & Lawn",
              popularLocations: "F-6, F-7, F-8, E-7, F-10, F-11, E-11",
              authority: "Islamabad Capital Territory (ICT) Union Council",
            },
            {
              venueType: "Masjid Nikah",
              popularLocations: "Faisal Mosque vicinity, Sector Jamia Masajid",
              authority: "ICT Union Council / CDA Sector Office",
            },
            {
              venueType: "Farmhouse & Marquee",
              popularLocations: "Chak Shahzad, Gulberg Greens, DHA, Bahria Enclave",
              authority: "ICT Union Council based on venue zone",
            },
            {
              venueType: "Court Marriage Chamber",
              popularLocations: "F-8 Markaz, Blue Area, G-10 Markaz",
              authority: "Licensed Nikah Registrar + ICT UC (MoFA ready)",
            },
          ]}
          documentsStandard={[
            "Original valid CNICs, NICOPs, or passports of bride and groom (18+).",
            "Original CNICs of two adult, sane Muslim witnesses attending in Islamabad.",
            "Agreed Haq Mehr terms and clarity on Nikah Nama Columns 13–19.",
            "4 passport-sized photographs each (for Affidavit & ICT UC filing).",
          ]}
          documentsSpecial={[
            "Divorced applicants: Official Union Council Talaq-nama / Divorce Certificate.",
            "Widowed applicants: Official Death Certificate of former spouse.",
            "Overseas partners (Online Nikah): Attested Wakalat Nama & valid NICOP/Passport.",
            "Foreign nationals: Valid passport, Pakistani visa, and Embassy NOC.",
          ]}
          nearbyCities={[
            { name: "Rawalpindi", href: "/rawalpindi" },
            { name: "Lahore", href: "/lahore" },
            { name: "Karachi", href: "/karachi" },
            { name: "Faisalabad", href: "/faisalabad" },
            { name: "Multan", href: "/multan" },
          ]}
        />

        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Islamabad Nikah Services FAQs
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
