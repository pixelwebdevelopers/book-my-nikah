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
  title: "Nikah Registration & Nikah Khawan in Rawalpindi — Online & Court Marriage",
  description:
    "Book registered Nikah Khawan services in Rawalpindi for Traditional Nikah, Online Nikah, and Court Marriage across Bahria Town, DHA, Chaklala Scheme III, Saddar, and Satellite Town.",
  path: "/rawalpindi",
  keywords: [
    "Nikah Khawan in Rawalpindi",
    "Nikah services Rawalpindi",
    "Court Marriage in Rawalpindi",
    "Online Nikah Rawalpindi",
    "RCB CCB MCR marriage registration Rawalpindi",
  ],
});

const RAWALPINDI_AREAS = [
  "Bahria Town Phases 1–8",
  "DHA Rawalpindi",
  "Chaklala Scheme III",
  "Rawalpindi Cantt & Saddar",
  "Satellite Town",
  "Katcheri Chowk & District Courts",
  "Askari Sectors & Gulraiz",
  "Peshawar Road & GT Road",
];

const RAWALPINDI_PROCESS = [
  {
    step: "01",
    title: "Select Service & Rawalpindi Area",
    detail:
      "Choose Traditional Nikah, Online Nikah, or Court Marriage and contact a verified registrar serving Bahria Town, DHA, Chaklala, or Saddar.",
  },
  {
    step: "02",
    title: "Pre-Verify CNICs & Haq Mehr",
    detail:
      "Share CNICs of the couple and two adult witnesses beforehand so Columns 13–19 and Haq Mehr are drafted cleanly.",
  },
  {
    step: "03",
    title: "Conduct Nikah & Sign Register",
    detail:
      "Complete the Khutbah and Ijab-o-Qubool at your Rawalpindi venue or private chamber and receive your signed Nikah Nama.",
  },
  {
    step: "04",
    title: "RCB, CCB or MCR Registration",
    detail:
      "The signed record is entered in the Rawalpindi CB (RCB), Chaklala CB (CCB), or MCR Union Council register for NADRA MRC.",
  },
];

const RAWALPINDI_FAQS = [
  {
    question: "What Nikah services are available in Rawalpindi on BookMyNikah?",
    answer:
      "Families in Rawalpindi can book verified Nikah Khawans for Traditional Nikah (home, masjid, marquee), Online Nikah via Google Meet/Zoom, and same-day Court Marriage near Katcheri Chowk, Saddar, and Bahria Town.",
  },
  {
    question: "Which authorities register marriages in Rawalpindi?",
    answer:
      "Cantonment areas register via Rawalpindi Cantonment Board (RCB) or Chaklala Cantonment Board (CCB), while city neighborhoods register via Municipal Corporation Rawalpindi (MCR) Union Councils.",
  },
  {
    question: "Do Rawalpindi Nikah Khawans cover Bahria Town & DHA?",
    answer:
      "Yes. Listed Rawalpindi scholars regularly serve Bahria Town Phases 1–8, DHA Rawalpindi, Chaklala Scheme III, and Satellite Town.",
  },
  {
    question: "Where do Court Marriages take place in Rawalpindi?",
    answer:
      "Court Marriages in Rawalpindi are conducted privately in licensed Nikah Registrar or family advocate chambers near Katcheri Chowk, Saddar, Chaklala, and Satellite Town—never in an open courtroom.",
  },
  {
    question: "How do I get a NADRA MRC in Rawalpindi Cantt vs. City?",
    answer:
      "After your Nikah Nama is entered in the Rawalpindi Cantonment Board (RCB), Chaklala CB (CCB), or MCR Union Council register, apply at that same office to collect your computerized NADRA MRC.",
  },
  {
    question: "Can overseas Pakistanis from Rawalpindi arrange an Online Nikah?",
    answer:
      "Yes. With an Embassy-attested Wakalat Nama and two adult witnesses physically present in Rawalpindi, your Nikah can be conducted live over Google Meet or Zoom.",
  },
];

export default function RawalpindiCityHubPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Rawalpindi", path: "/rawalpindi" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan, Online Nikah & Court Marriage in Rawalpindi",
      areaServed: { "@type": "City", name: "Rawalpindi" },
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/rawalpindi`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: RAWALPINDI_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan & Register a Marriage in Rawalpindi",
      description:
        "Four steps to book a verified Nikah Khawan and register a marriage in Rawalpindi.",
      steps: RAWALPINDI_PROCESS.map((s) => ({ name: s.title, text: s.detail })),
    }),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Rawalpindi" }]}
          badge="Rawalpindi · RCB, CCB & MCR"
          title="Nikah Khawan & Nikah Registration in Rawalpindi"
          description="Connect directly with licensed Nikah Khawans in Rawalpindi for Traditional Nikah, Online Nikah, and Court Marriage across Bahria Town, DHA, Chaklala Scheme III, Saddar, and Satellite Town."
          imageSrc="/images/city-rawalpindi.webp"
          imageAlt="Historic architecture in Rawalpindi representing verified Nikah services"
          primaryCta={{
            label: "Book Rawalpindi Nikah Khawan",
            href: "#providers",
          }}
          secondaryCta={{
            label: "Explore Rawalpindi Services",
            href: "#services",
          }}
        />

        <AeoSummaryTable
          headingId="rawalpindi-hub-summary"
          eyebrow="Rawalpindi Overview"
          title="Marriage Registration & Nikah Services in Rawalpindi"
          directAnswer="BookMyNikah connects families in Rawalpindi with RCB, CCB, and MCR licensed Nikah Khawans for Traditional Nikah ceremonies, discreet Court Marriage chambers near Katcheri Chowk and Saddar, and Online Nikah for overseas spouses—yielding a valid Punjab Nikah Nama and NADRA MRC."
          rows={[
            { label: "Services Available", value: "Traditional Nikah, Online Nikah & Court Marriage" },
            { label: "Key Areas", value: "Bahria Town, DHA, Chaklala, Saddar, Satellite Town" },
            { label: "Registration Bodies", value: "RCB, Chaklala CB (CCB), and MCR Union Councils" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC / NICOP" },
          ]}
          regulationNote={{
            lawName: "Punjab & Cantt Law",
            title: "Rawalpindi Regulations",
            details: [
              "Governed by MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "Cantt wards register with RCB/CCB while city wards register with MCR Union Councils.",
            ],
          }}
        />

        <TraditionalVenueCards city="Rawalpindi" />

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
          <CityServiceProvidersSection city="Rawalpindi" />
        </Suspense>

        <section
          id="services"
          className="border-t border-brand-border bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Nikah Pathways in Rawalpindi
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <Link
                href="/traditional-nikah/rawalpindi"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Home className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Traditional Nikah in Rawalpindi
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Home, masjid, and marquee ceremonies across Bahria Town, DHA,
                  Chaklala Scheme III, and Satellite Town.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Rawalpindi Traditional Nikah{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/online-nikah"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Globe className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Online Nikah (Rawalpindi &amp; Overseas)
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Remote video Nikah via Google Meet or Zoom with Wakeel proxy
                  and Rawalpindi registration.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Online Nikah <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/court-marriage/rawalpindi"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Scale className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Court Marriage in Rawalpindi
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Same-day private legal marriage registration near Katcheri
                  Chowk, Saddar, and Bahria Town.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Rawalpindi Court Marriage{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                Rawalpindi Neighborhoods Covered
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

        <CitySeoDeepDive
          city="Rawalpindi"
          processTitle="How Nikah Booking & Registration Works in Rawalpindi"
          processSteps={RAWALPINDI_PROCESS}
          venueTitle="Rawalpindi Ceremony Settings & Registration Authorities"
          venueRows={[
            {
              venueType: "Home & Lawn Nikah",
              popularLocations: "Bahria Town Phases 1–8, DHA, Satellite Town",
              authority: "RCB, CCB, or MCR Union Council",
            },
            {
              venueType: "Masjid Nikah",
              popularLocations: "Saddar, Chaklala Scheme III, Sector Masajid",
              authority: "Rawalpindi CB (RCB) / Chaklala CB (CCB)",
            },
            {
              venueType: "Marquee & Club Venue",
              popularLocations: "GT Road, Murree Road, Garrison Venues",
              authority: "RCB / CCB / MCR based on venue ward",
            },
            {
              venueType: "Court Marriage Chamber",
              popularLocations: "Katcheri Chowk, Saddar, Chaklala",
              authority: "Licensed Nikah Registrar + RCB / MCR",
            },
          ]}
          documentsStandard={[
            "Original valid CNICs of both bride and groom (18+ years).",
            "Original CNICs of two adult, sane Muslim witnesses attending in Rawalpindi.",
            "Agreed Haq Mehr terms and clarity on Nikah Nama Columns 13–19.",
            "4 passport-sized photographs each (for Affidavit & UC filing).",
          ]}
          documentsSpecial={[
            "Divorced applicants: Official Union Council Talaq-nama / Divorce Certificate.",
            "Widowed applicants: Official Death Certificate of former spouse.",
            "Overseas partners (Online Nikah): Attested Wakalat Nama & valid NICOP/Passport.",
            "Foreign nationals: Valid passport, Pakistani visa, and Embassy NOC.",
          ]}
          nearbyCities={[
            { name: "Islamabad", href: "/islamabad" },
            { name: "Lahore", href: "/lahore" },
            { name: "Faisalabad", href: "/faisalabad" },
            { name: "Multan", href: "/multan" },
            { name: "Karachi", href: "/karachi" },
          ]}
        />

        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Nikah Services FAQs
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
