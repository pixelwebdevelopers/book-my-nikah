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
  title: "Nikah Registration & Nikah Khawan in Multan — Online & Court Marriage",
  description:
    "Book registered Nikah Khawan services in Multan for Traditional Nikah, Online Nikah, and Court Marriage across Multan Cantt, Gulgasht, Bosan Road, Model Town, and DHA Multan.",
  path: "/multan",
  keywords: [
    "Nikah Khawan in Multan",
    "Nikah services Multan",
    "Court Marriage in Multan",
    "Online Nikah Multan",
    "Multan Cantt Gulgasht DHA Multan Nikah Khawan",
  ],
});

const MULTAN_AREAS = [
  "Multan Cantt & Abdali Road",
  "Gulgasht Colony & Bosan Road",
  "Model Town & New Multan",
  "DHA Multan",
  "Wapda Town & Buch Villas",
  "Katcheri Road & District Courts",
  "Shah Rukn-e-Alam Colony",
  "Northern Bypass Marquees",
];

const MULTAN_PROCESS = [
  {
    step: "01",
    title: "Select Service & Multan Area",
    detail:
      "Choose Traditional Nikah, Online Nikah, or Court Marriage and contact a verified registrar serving Multan Cantt, Gulgasht, Bosan Road, or DHA Multan.",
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
      "Complete the Khutbah and Ijab-o-Qubool at your Multan venue or private chamber and receive your signed Nikah Nama.",
  },
  {
    step: "04",
    title: "MCB or Multan UC Registration",
    detail:
      "The signed record is entered in the Multan Cantonment Board (MCB) or Metropolitan Corporation Multan UC register for NADRA MRC.",
  },
];

const MULTAN_FAQS = [
  {
    question: "What Nikah services are available in Multan on BookMyNikah?",
    answer:
      "Families in Multan can book licensed Nikah Khawans for Traditional Nikah (home, masjid, marquee), Online Nikah via Google Meet/Zoom, and same-day Court Marriage near Katcheri Road, Multan Cantt, and Gulgasht.",
  },
  {
    question: "Which authorities register marriages in Multan?",
    answer:
      "Multan Cantt marriages register through Multan Cantonment Board (MCB), while city neighborhoods register through Metropolitan Corporation Multan (MCM) Union Councils for NADRA MRC issuance.",
  },
  {
    question: "Do Multan Nikah Khawans serve DHA Multan and Buch Villas?",
    answer:
      "Yes. Listed Nikah Khawans travel across DHA Multan, Buch Villas, Wapda Town, Gulgasht, and Bosan Road.",
  },
  {
    question: "Can the Nikah Khutbah in Multan be delivered in Urdu, Saraiki, or English?",
    answer:
      "Yes. Listed scholars in Multan can conduct the ceremony in Urdu and Arabic while explaining the vows in English or Saraiki for family elders.",
  },
  {
    question: "How fast is Court Marriage registration in Multan?",
    answer:
      "With original 18+ CNICs and two adult witnesses present, a private Court Marriage near Katcheri Road or Multan Cantt is completed within 1 to 2 hours on the same day.",
  },
  {
    question: "How do Multan families get a NADRA Marriage Certificate after Nikah?",
    answer:
      "Submit your signed Urdu Nikah Nama and CNIC copies at the Multan Cantonment Board (MCB) or Metropolitan Corporation Multan Union Council where the Nikah was logged to receive your computerized NADRA MRC.",
  },
];

export default function MultanCityHubPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Multan", path: "/multan" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan, Online Nikah & Court Marriage in Multan",
      areaServed: { "@type": "City", name: "Multan" },
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/multan`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MULTAN_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    buildHowToSchema({
      name: "How to Book a Nikah Khawan & Register a Marriage in Multan",
      description:
        "Four steps to book a verified Nikah Khawan and register a marriage in Multan.",
      steps: MULTAN_PROCESS.map((s) => ({ name: s.title, text: s.detail })),
    }),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Multan" }]}
          badge="Multan · MCB & UC Registered"
          title="Nikah Khawan & Nikah Registration in Multan"
          description="Connect directly with licensed Nikah Khawans in Multan for Traditional Nikah, Online Nikah, and Court Marriage across Multan Cantt, Gulgasht, Bosan Road, Model Town, and DHA Multan."
          imageSrc="/images/city-multan.webp"
          imageAlt="Tomb of Shah Rukn-e-Alam in Multan representing verified Nikah services"
          primaryCta={{ label: "Book Multan Nikah Khawan", href: "#providers" }}
          secondaryCta={{
            label: "Explore Multan Services",
            href: "#services",
          }}
        />

        <AeoSummaryTable
          headingId="multan-hub-summary"
          eyebrow="Multan Overview"
          title="Marriage Registration & Nikah Services in Multan"
          directAnswer="BookMyNikah connects families in Multan with MCB and Metropolitan Corporation Multan licensed Nikah Khawans for Traditional Nikah ceremonies, discreet Court Marriage chambers near Katcheri Road and Cantt, and Online Nikah for overseas spouses—yielding a valid Punjab Nikah Nama and NADRA MRC."
          rows={[
            { label: "Services Available", value: "Traditional Nikah, Online Nikah & Court Marriage" },
            { label: "Key Areas", value: "Multan Cantt, Gulgasht, Bosan Road, Model Town, DHA Multan" },
            { label: "Registration Bodies", value: "Multan Cantonment Board (MCB) & Multan Union Councils" },
            { label: "Minimum Age Standard", value: "18+ years with valid original CNIC / NICOP" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Multan Regulations",
            details: [
              "Governed by MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "Multan Cantt ceremonies register via MCB while city venues register via MCM Union Councils.",
            ],
          }}
        />

        <TraditionalVenueCards city="Multan" />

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
          <CityServiceProvidersSection city="Multan" />
        </Suspense>

        <section
          id="services"
          className="border-t border-brand-border bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Nikah Pathways in Multan
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <Link
                href="/traditional-nikah/multan"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Home className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Traditional Nikah in Multan
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Home, masjid, and marquee ceremonies across Multan Cantt,
                  Gulgasht, Bosan Road, and DHA Multan.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Multan Traditional Nikah{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/online-nikah"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Globe className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Online Nikah (Multan &amp; Overseas)
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Remote video Nikah via Google Meet or Zoom with Wakeel proxy
                  and Multan registration.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Online Nikah <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/court-marriage/multan"
                className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-all hover:border-brand-accent"
              >
                <Scale className="h-6 w-6 text-brand-primary" />
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                  Court Marriage in Multan
                </h3>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Same-day private legal marriage registration near Katcheri
                  Road, Multan Cantt, and Gulgasht.
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-accent-ink">
                  Explore Multan Court Marriage{" "}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                Multan Neighborhoods Covered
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

        <CitySeoDeepDive
          city="Multan"
          processTitle="How Nikah Booking & Registration Works in Multan"
          processSteps={MULTAN_PROCESS}
          venueTitle="Multan Ceremony Settings & Registration Authorities"
          venueRows={[
            {
              venueType: "Home & Courtyard Nikah",
              popularLocations: "Multan Cantt, Gulgasht Colony, Model Town, Buch Villas",
              authority: "Multan Cantonment Board (MCB) or MCM UC",
            },
            {
              venueType: "Masjid Nikah",
              popularLocations: "Sector & Jamia Masajid across Multan",
              authority: "Concerned MCB / MCM Union Council",
            },
            {
              venueType: "Marquee & Banquet",
              popularLocations: "Bosan Road, Northern Bypass, DHA Multan",
              authority: "MCM Union Council / MCB based on venue ward",
            },
            {
              venueType: "Court Marriage Chamber",
              popularLocations: "Katcheri Road, District Courts, Multan Cantt",
              authority: "Licensed Nikah Registrar + MCB / MCM UC",
            },
          ]}
          documentsStandard={[
            "Original valid CNICs of both bride and groom (18+ years).",
            "Original CNICs of two adult, sane Muslim witnesses attending in Multan.",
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
            { name: "Faisalabad", href: "/faisalabad" },
            { name: "Islamabad", href: "/islamabad" },
            { name: "Rawalpindi", href: "/rawalpindi" },
            { name: "Karachi", href: "/karachi" },
          ]}
        />

        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Multan Nikah Services FAQs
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
