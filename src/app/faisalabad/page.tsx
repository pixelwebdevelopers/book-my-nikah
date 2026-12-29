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
  title: "Nikah Registration & Nikah Khawan in Faisalabad — Online & Court Marriage",
  description:
    "Book registered Nikah Khawan services in Faisalabad for Traditional Nikah, Online Nikah, and Court Marriage across D Ground, Peoples Colony, Madina Town, Civil Lines, and Canal Road.",
  path: "/faisalabad",
  keywords: [
    "Nikah Khawan in Faisalabad",
    "Nikah services Faisalabad",
    "Court Marriage in Faisalabad",
    "Online Nikah Faisalabad",
    "D Ground Peoples Colony Madina Town Nikah Khawan",
  ],
});

const FAISALABAD_AREAS = [
  "D Ground & Peoples Colony",
  "Madina Town & Susan Road",
  "Civil Lines & District Courts",
  "Kohinoor City & Canal Road",
  "Wapda City & FDA City",
  "Samanabad & Gulberg",
  "Sargodha Road Marquees",
  "Satiana Road & Jaranwala Road",
];

const FAISALABAD_PROCESS = [
  {
    step: "01",
    title: "Select Service & Faisalabad Area",
    detail:
      "Choose Traditional Nikah, Online Nikah, or Court Marriage and contact a verified registrar serving D Ground, Peoples Colony, Madina Town, or Canal Road.",
  },
  {
    step: "02",
    title: "Pre-Verify CNICs & Haq Mehr",
    detail:
      "Share CNICs of the couple and two adult witnesses beforehand so the Punjab Nikah Nama columns are prepared accurately.",
  },
  {
    step: "03",
    title: "Conduct Nikah & Sign Register",
    detail:
      "Complete the Khutbah and Ijab-o-Qubool at your Faisalabad home, marquee, or chamber and receive your signed Nikah Nama.",
  },
  {
    step: "04",
    title: "Faisalabad UC Registration",
    detail:
      "The signed record is entered in the Municipal Corporation Faisalabad (MCF) Union Council register for NADRA MRC.",
  },
];

const FAISALABAD_FAQS = [
  {
    question: "What Nikah services are available in Faisalabad on BookMyNikah?",
    answer:
      "Families in Faisalabad can book Union Council licensed Nikah Khawans for Traditional Nikah (home, masjid, marquee), Online Nikah via Google Meet/Zoom, and same-day Court Marriage near Civil Lines, D Ground, and Madina Town.",
  },
  {
    question: "Which authority issues NADRA MRC in Faisalabad?",
    answer:
      "Marriages are entered in the local Municipal Corporation Faisalabad (MCF) Union Council register, which issues your computerized NADRA Marriage Registration Certificate (MRC).",
  },
  {
    question: "Which Faisalabad areas do your Nikah Khawans cover?",
    answer:
      "Verified scholars cover D Ground, Peoples Colony, Madina Town, Civil Lines, Kohinoor City, Canal Road, Wapda City, and major marquee corridors.",
  },
  {
    question: "Can we book a Nikah Khawan for a Canal Road marquee in Faisalabad?",
    answer:
      "Yes. Listed Nikah Khawans regularly conduct marquee and banquet ceremonies along Canal Road, Satiana Road, and Sargodha Road with punctual coordination.",
  },
  {
    question: "How long does Court Marriage registration take in Faisalabad?",
    answer:
      "With original 18+ CNICs and two adult witnesses present, a private Court Marriage in Civil Lines or D Ground chambers is typically completed within 1 to 2 hours.",
  },
  {
    question: "Can overseas families from Faisalabad do an Online Nikah?",
    answer:
      "Yes. Using an attested Wakalat Nama and two physical witnesses in Faisalabad, overseas partners can complete their Nikah via Google Meet or Zoom with full Union Council registration.",
  },
];

export default function FaisalabadCityHubPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Faisalabad", path: "/faisalabad" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan, Online Nikah & Court Marriage in Faisalabad",
      areaServed: { "@type": "City", name: "Faisalabad" },
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/faisalabad`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAISALABAD_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan & Register a Marriage in Faisalabad",
      description:
        "Four steps to book a verified Nikah Khawan and register a marriage in Faisalabad.",
      steps: FAISALABAD_PROCESS.map((s) => ({ name: s.title, text: s.detail })),
    }),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Faisalabad" }]}
          badge="Faisalabad · Union Council Registered"
          title="Nikah Khawan & Nikah Registration in Faisalabad"
          description="Connect directly with licensed Nikah Khawans in Faisalabad for Traditional Nikah, Online Nikah, and Court Marriage across D Ground, Peoples Colony, Madina Town, Civil Lines, and Canal Road."
          imageSrc="/images/city-faisalabad.webp"
          imageAlt="Ghanta Ghar Clock Tower in Faisalabad representing verified Nikah services"
          primaryCta={{
            label: "Book Faisalabad Nikah Khawan",
            href: "#providers",
          }}
          secondaryCta={{
            label: "Explore Faisalabad Services",
            href: "#services",
          }}
        />

        <AeoSummaryTable
          headingId="faisalabad-hub-summary"
          eyebrow="Faisalabad Overview"
          title="Marriage Registration & Nikah Services in Faisalabad"
          directAnswer="BookMyNikah connects families in Faisalabad with Municipal Corporation Faisalabad (MCF) licensed Nikah Khawans for Traditional Nikah ceremonies, discreet Court Marriage chambers near Civil Lines and D Ground, and Online Nikah for overseas spouses—yielding a valid Punjab Nikah Nama and NADRA MRC."
          rows={[
            { label: "Services Available", value: "Traditional Nikah, Online Nikah & Court Marriage" },
            { label: "Key Areas", value: "D Ground, Peoples Colony, Madina Town, Civil Lines, Canal Road" },
            { label: "Registration Body", value: "Municipal Corporation Faisalabad (MCF) Union Councils" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC / NICOP" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Faisalabad Regulations",
            details: [
              "Governed by MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "All 25 columns of the Punjab Nikah Nama must be filled accurately before UC filing.",
            ],
          }}
        />

        <TraditionalVenueCards city="Faisalabad" />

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
          <CityServiceProvidersSection city="Faisalabad" />
        </Suspense>

        <section
          id="services"
          className="border-t border-brand-border bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Nikah Pathways in Faisalabad
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <Link
                href="/traditional-nikah/faisalabad"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Home className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Traditional Nikah in Faisalabad
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Home, masjid, and Canal Road marquee ceremonies across D
                  Ground, Peoples Colony, and Madina Town.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Faisalabad Traditional Nikah{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/online-nikah"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Globe className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Online Nikah (Faisalabad &amp; Overseas)
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Remote video Nikah via Google Meet or Zoom with Wakeel proxy
                  and Faisalabad UC registration.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Online Nikah <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/court-marriage/faisalabad"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Scale className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Court Marriage in Faisalabad
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Same-day private legal marriage registration near Civil Lines,
                  District Courts, D Ground, and Madina Town.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Faisalabad Court Marriage{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                Faisalabad Neighborhoods Covered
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

        <CitySeoDeepDive
          city="Faisalabad"
          processTitle="How Nikah Booking & Registration Works in Faisalabad"
          processSteps={FAISALABAD_PROCESS}
          venueTitle="Faisalabad Ceremony Settings & Registration Authorities"
          venueRows={[
            {
              venueType: "Home & Lawn Nikah",
              popularLocations: "D Ground, Peoples Colony, Madina Town, Civil Lines",
              authority: "Municipal Corporation Faisalabad (MCF) UC",
            },
            {
              venueType: "Masjid Nikah",
              popularLocations: "Neighborhood & Jamia Masajid across Faisalabad",
              authority: "Concerned MCF Union Council",
            },
            {
              venueType: "Marquee & Banquet",
              popularLocations: "Canal Road, Satiana Road, Sargodha Road",
              authority: "MCF Union Council based on venue ward",
            },
            {
              venueType: "Court Marriage Chamber",
              popularLocations: "Civil Lines, District Courts, D Ground",
              authority: "Licensed Nikah Registrar + MCF UC",
            },
          ]}
          documentsStandard={[
            "Original valid CNICs of both bride and groom (18+ years).",
            "Original CNICs of two adult, sane Muslim witnesses attending in Faisalabad.",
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
            { name: "Multan", href: "/multan" },
            { name: "Islamabad", href: "/islamabad" },
            { name: "Rawalpindi", href: "/rawalpindi" },
            { name: "Karachi", href: "/karachi" },
          ]}
        />

        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Faisalabad Nikah Services FAQs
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
