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
  title: "Nikah Registration & Nikah Khawan in Karachi — Online & Court Marriage",
  description:
    "Book registered Nikah Khawan services in Karachi for Traditional Nikah, Online Nikah, and 18+ Court Marriage across DHA, Clifton, PECHS, Gulshan, and North Nazimabad.",
  path: "/karachi",
  keywords: [
    "Nikah Khawan in Karachi",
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

const KARACHI_PROCESS = [
  {
    step: "01",
    title: "Select Service & Karachi Locality",
    detail:
      "Choose Traditional Nikah, Online Nikah, or Court Marriage and connect with a verified Karachi registrar serving DHA, Clifton, PECHS, or Gulshan.",
  },
  {
    step: "02",
    title: "Verify Strictly 18+ CNICs (Sindh Law)",
    detail:
      "Under the Sindh Child Marriage Restraint Act, both partners must be 18+. Share CNIC copies beforehand to prepare the Nikah Nama.",
  },
  {
    step: "03",
    title: "Conduct Ceremony & Witness Signing",
    detail:
      "Complete the Khutbah and Ijab-o-Qubool at your Karachi venue or private chamber before two adult Muslim witnesses.",
  },
  {
    step: "04",
    title: "TMC or CBC Register Entry",
    detail:
      "Your Nikah Nama is entered into the Karachi Town Municipal Corporation (TMC) or Clifton Cantonment Board (CBC) register for NADRA MRC.",
  },
];

const KARACHI_FAQS = [
  {
    question: "What Nikah services are available in Karachi on BookMyNikah?",
    answer:
      "Families in Karachi can book verified Nikah Khawans for Traditional Nikah (home, masjid, marquee), Online Nikah via Google Meet/Zoom with Wakeel proxy, and same-day 18+ Court Marriage in private chambers.",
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
  {
    question: "Can we book a Nikah Khawan in DHA or Clifton Karachi for a home ceremony?",
    answer:
      "Yes. Verified Nikah Khawans on BookMyNikah regularly conduct home, apartment, and marquee ceremonies across DHA Phases 1–8, Clifton, PECHS, Gulshan-e-Iqbal, and North Nazimabad.",
  },
  {
    question: "How do overseas couples register an Online Nikah in Karachi?",
    answer:
      "An overseas spouse sends an Embassy-attested Wakalat Nama to a trusted Wakeel in Karachi, joins the live video Nikah with the Karachi Nikah Khawan and two physical witnesses, and receives a TMC or CBC registered Nikah Nama.",
  },
  {
    question: "How fast is Court Marriage registration in Karachi?",
    answer:
      "Once 18+ CNICs and two adult witnesses are verified, a private Court Marriage in Clifton, DHA, or Saddar chambers is typically completed within 1 to 2 hours on the same day.",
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
      name: "Nikah Khawan, Online Nikah & Court Marriage in Karachi",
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
    buildHowToSchema({
      name: "How to Book a Nikah Khawan & Register a Marriage in Karachi",
      description:
        "Four steps to book a verified Nikah Khawan and register an 18+ Nikah in Karachi under Sindh law.",
      steps: KARACHI_PROCESS.map((s) => ({ name: s.title, text: s.detail })),
    }),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Karachi" }]}
          badge="Karachi · TMC & CBC Registered"
          title="Nikah Khawan & Nikah Registration in Karachi"
          description="Connect directly with licensed Nikah Khawans in Karachi for Traditional Nikah, Online Nikah, and 18+ Court Marriage across DHA, Clifton, PECHS, Gulshan, and North Nazimabad."
          imageSrc="/images/city-karachi.webp"
          imageAlt="Mazar-e-Quaid in Karachi representing verified Nikah services in Karachi"
          primaryCta={{ label: "Book Karachi Nikah Khawan", href: "#providers" }}
          secondaryCta={{
            label: "Explore Karachi Services",
            href: "#services",
          }}
        />

        <AeoSummaryTable
          headingId="karachi-hub-summary"
          eyebrow="Karachi Overview"
          title="Marriage Registration & Nikah Services in Karachi"
          directAnswer="BookMyNikah connects families in Karachi with TMC and Clifton Cantonment Board (CBC) licensed Nikah Khawans for Traditional Nikah ceremonies, discreet 18+ Court Marriage chambers, and Online Nikah for overseas spouses—producing a valid Nikah Nama and NADRA MRC."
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

        <TraditionalVenueCards city="Karachi" />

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

        <CitySeoDeepDive
          city="Karachi"
          processTitle="How Nikah Booking & Registration Works in Karachi"
          processSteps={KARACHI_PROCESS}
          venueTitle="Karachi Ceremony Settings & Registration Authorities"
          venueRows={[
            {
              venueType: "Home & Apartment Nikah",
              popularLocations: "Clifton, DHA Phases 1–8, PECHS, North Nazimabad",
              authority: "Clifton Cantonment Board (CBC) or Karachi TMC UC",
            },
            {
              venueType: "Masjid Nikah",
              popularLocations: "Masjid-e-Tooba, Sultan Masjid, Local Jamia Masajid",
              authority: "Concerned CBC / Karachi TMC Union Council",
            },
            {
              venueType: "Evening Marquee & Lawn",
              popularLocations: "Shahrah-e-Faisal, Karsaz, Sea View, Bahria Karachi",
              authority: "Karachi TMC UC / Malir Cantonment Board",
            },
            {
              venueType: "Court Marriage Chamber",
              popularLocations: "Clifton, DHA, Saddar, City Courts Vicinity",
              authority: "Licensed Nikah Registrar + TMC / CBC",
            },
          ]}
          documentsStandard={[
            "Original valid CNICs of both bride and groom (strictly 18+ in Sindh).",
            "Original CNICs of two adult, sane Muslim witnesses attending in Karachi.",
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
            { name: "Lahore", href: "/lahore" },
            { name: "Islamabad", href: "/islamabad" },
            { name: "Rawalpindi", href: "/rawalpindi" },
            { name: "Faisalabad", href: "/faisalabad" },
            { name: "Multan", href: "/multan" },
          ]}
        />

        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Nikah Services FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={KARACHI_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
              <Link
                href="/resources/documents-required-for-nikah-in-karachi"
                className="rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-brand-primary hover:border-brand-accent"
              >
                Karachi Nikah Documents Checklist &rarr;
              </Link>
              <Link
                href="/resources/best-mosques-for-nikah-in-karachi"
                className="rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-brand-primary hover:border-brand-accent"
              >
                Best Mosques for Nikah in Karachi &rarr;
              </Link>
              <Link
                href="/resources/urgent-same-day-nikah-karachi"
                className="rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-brand-primary hover:border-brand-accent"
              >
                Urgent Same-Day Nikah in Karachi &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
