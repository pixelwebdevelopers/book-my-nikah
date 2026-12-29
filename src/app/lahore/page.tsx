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
  title: "Nikah Registration & Nikah Khawan in Lahore — Online & Court Marriage",
  description:
    "Book registered Nikah Khawan services in Lahore for Traditional Nikah, Online Nikah, and Court Marriage across DHA, Gulberg, Model Town, Johar Town, Cantt, and Bahria Town.",
  path: "/lahore",
  keywords: [
    "Nikah Khawan in Lahore",
    "Nikah services Lahore",
    "Court Marriage in Lahore",
    "Online Nikah Lahore",
    "Nikah Registrar DHA Gulberg Bahria Town Lahore",
  ],
});

const LAHORE_AREAS = [
  "DHA Phases 1–8",
  "Gulberg I, II & III",
  "Model Town & Garden Town",
  "Johar Town & Wapda Town",
  "Lahore Cantt & Cavalry Ground",
  "Bahria Town & Lake City",
  "Aiwan-e-Adl & Mall Road",
  "Bedian Road Farmhouses",
];

const LAHORE_PROCESS = [
  {
    step: "01",
    title: "Select Service & Lahore Area",
    detail:
      "Choose Traditional Nikah, Online Nikah, or Court Marriage and contact a verified Lahore registrar serving DHA, Gulberg, Cantt, or Bahria Town.",
  },
  {
    step: "02",
    title: "Pre-Check CNICs & Punjab Nikah Nama",
    detail:
      "Share CNICs of the couple and two adult witnesses beforehand so Haq Mehr and Columns 13–19 are prepared cleanly without errors.",
  },
  {
    step: "03",
    title: "Conduct Nikah & Sign Register",
    detail:
      "Complete the Khutbah and Ijab-o-Qubool at your Lahore home, marquee, or private chamber and receive your signed Nikah Nama copies.",
  },
  {
    step: "04",
    title: "MCL or LCB Union Council Entry",
    detail:
      "Your Nikah Nama is entered into the Metropolitan Corporation Lahore (MCL) or Lahore Cantonment Board (LCB) register for NADRA MRC.",
  },
];

const LAHORE_FAQS = [
  {
    question: "What Nikah services are available in Lahore on BookMyNikah?",
    answer:
      "Families in Lahore can book verified Nikah Khawans for in-person Traditional Nikah (home, masjid, marquee), remote Online Nikah via Google Meet/Zoom with Wakeel support, and same-day legal Court Marriage in private chambers.",
  },
  {
    question: "Which authorities register marriages in Lahore?",
    answer:
      "City neighborhoods register through Metropolitan Corporation Lahore (MCL) Union Councils, while Cantonment areas register through Lahore Cantonment Board (LCB) or Walton Cantonment for NADRA MRC issuance.",
  },
  {
    question: "Which Lahore areas do your Nikah Khawans serve?",
    answer:
      "Listed Nikah Khawans cover DHA Phases 1–8, Gulberg, Model Town, Johar Town, Wapda Town, Bahria Town, Cantt, Bedian Road farmhouses, and central Lahore.",
  },
  {
    question: "How long does it take to get a NADRA Marriage Certificate in Lahore?",
    answer:
      "Once your Nikah Khawan enters the signed Nikah Nama into the MCL Union Council or Lahore Cantonment Board (LCB) register, the computerized NADRA MRC is typically issued within 3 to 7 working days.",
  },
  {
    question: "Can overseas Pakistanis book an Online Nikah with family in Lahore?",
    answer:
      "Yes. An overseas bride or groom can appoint a Wakeel in Lahore via an Embassy-attested Wakalat Nama, join live on Google Meet or Zoom, and have two physical witnesses sign with the Lahore Nikah Khawan.",
  },
  {
    question: "Is same-day Court Marriage available in Lahore?",
    answer:
      "Yes. With original 18+ CNICs and two adult witnesses, a Court Marriage in Lahore is completed within 1 to 2 hours in a private registrar chamber near Aiwan-e-Adl, Gulberg, or Model Town.",
  },
];

export default function LahoreCityHubPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Lahore", path: "/lahore" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan, Online Nikah & Court Marriage in Lahore",
      areaServed: { "@type": "City", name: "Lahore" },
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/lahore`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LAHORE_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan & Register a Marriage in Lahore",
      description:
        "Four steps to book a verified Nikah Khawan and register a Nikah in Lahore.",
      steps: LAHORE_PROCESS.map((s) => ({ name: s.title, text: s.detail })),
    }),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Lahore" }]}
          badge="Lahore · MCL & LCB Registered"
          title="Nikah Khawan & Nikah Registration in Lahore"
          description="Connect directly with licensed Nikah Khawans in Lahore for Traditional Nikah, Online Nikah, and Court Marriage across DHA, Gulberg, Model Town, Johar Town, Cantt, and Bahria Town."
          imageSrc="/images/city-lahore.webp"
          imageAlt="Badshahi Mosque in Lahore representing verified Nikah services in Lahore"
          primaryCta={{ label: "Book Lahore Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "Explore Lahore Services", href: "#services" }}
        />

        <AeoSummaryTable
          headingId="lahore-hub-summary"
          eyebrow="Lahore Overview"
          title="Marriage Registration & Nikah Services in Lahore"
          directAnswer="BookMyNikah connects families in Lahore with Union Council (MCL) and Lahore Cantonment Board (LCB) licensed Nikah Khawans for Traditional Nikah ceremonies, same-day Court Marriage chambers, and Online Nikah for overseas spouses—all yielding a valid Punjab Nikah Nama and NADRA MRC."
          rows={[
            { label: "Services Available", value: "Traditional Nikah, Online Nikah & Court Marriage" },
            { label: "Key Areas", value: "DHA, Gulberg, Model Town, Johar Town, Cantt, Bahria Town" },
            { label: "Registration Bodies", value: "MCL Union Councils & Lahore Cantonment Board (LCB)" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC / NICOP" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Lahore & Punjab Regulations",
            details: [
              "Governed by MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "All 25 columns of the Punjab Nikah Nama (including Haq Mehr & Columns 13–19) must be filled clearly.",
            ],
          }}
        />

        <TraditionalVenueCards city="Lahore" />

        {/* Conditional Service Provider Sections (Hidden automatically if 0 providers) */}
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
          <CityServiceProvidersSection city="Lahore" />
        </Suspense>

        {/* Dedicated Lahore Service Pathways */}
        <section
          id="services"
          className="border-t border-brand-border bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Nikah Pathways in Lahore
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <Link
                href="/traditional-nikah/lahore"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Home className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Traditional Nikah in Lahore
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  In-person home, masjid, and marquee Nikah ceremonies across
                  DHA, Gulberg, Model Town, and Bahria Town.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Lahore Traditional Nikah{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/online-nikah"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Globe className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Online Nikah (Lahore &amp; Overseas)
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Remote video Nikah via Google Meet or Zoom with Wakeel proxy
                  and Lahore Union Council registration.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Online Nikah <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/court-marriage/lahore"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Scale className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Court Marriage in Lahore
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Same-day private legal marriage registration near Aiwan-e-Adl,
                  Gulberg, Model Town, and Cantt.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Lahore Court Marriage{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                Lahore Neighborhoods Covered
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

        <CitySeoDeepDive
          city="Lahore"
          processTitle="How Nikah Booking & Registration Works in Lahore"
          processSteps={LAHORE_PROCESS}
          venueTitle="Lahore Ceremony Settings & Registration Authorities"
          venueRows={[
            {
              venueType: "Home & Lawn Nikah",
              popularLocations: "DHA Phases 1–8, Model Town, Gulberg, Bahria Town",
              authority: "MCL Union Council or Lahore Cantonment Board (LCB)",
            },
            {
              venueType: "Masjid Nikah",
              popularLocations: "Badshahi Mosque vicinity, Sector & Jamia Masajid",
              authority: "Concerned MCL Ward / Walton Cantonment Board",
            },
            {
              venueType: "Marquee & Farmhouse",
              popularLocations: "Bedian Road, Raiwind Road, Gulberg Banquet Halls",
              authority: "MCL Union Council / LCB based on venue ward",
            },
            {
              venueType: "Court Marriage Chamber",
              popularLocations: "Aiwan-e-Adl, Mall Road, Gulberg, Model Town",
              authority: "Licensed Nikah Registrar + MCL / LCB UC",
            },
          ]}
          documentsStandard={[
            "Original valid CNICs of both bride and groom (18+ years).",
            "Original CNICs of two adult, sane Muslim witnesses attending in Lahore.",
            "Agreed Haq Mehr terms and clarity on Nikah Nama Columns 13–19.",
            "4 passport-sized photographs each (for Court Marriage / UC filing).",
          ]}
          documentsSpecial={[
            "Divorced applicants: Official Union Council Talaq-nama / Divorce Certificate.",
            "Widowed applicants: Official Death Certificate of former spouse.",
            "Overseas partners (Online Nikah): Attested Wakalat Nama & valid NICOP/Passport.",
            "Foreign nationals: Valid passport, Pakistani visa, and Embassy NOC.",
          ]}
          nearbyCities={[
            { name: "Islamabad", href: "/islamabad" },
            { name: "Rawalpindi", href: "/rawalpindi" },
            { name: "Faisalabad", href: "/faisalabad" },
            { name: "Multan", href: "/multan" },
            { name: "Karachi", href: "/karachi" },
          ]}
        />

        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Lahore Nikah Services FAQs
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
