import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  MapPin,
  Scale,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, buildHowToSchema, constructMetadata } from "@/lib/seo";
import { getCourtMarriageProvidersWithCityFallback } from "@/lib/services-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Court Marriage in Multan — Procedure, Fees & Registration",
  description:
    "Arrange a fast, private Court Marriage in Multan with verified Nikah Registrars near District Courts, Multan Cantt, Gulgasht, Bosan Road, and DHA Multan under MFLO 1961.",
  path: "/court-marriage/multan",
  keywords: [
    "Court Marriage in Multan",
    "Court Marriage Multan Cantt Katcheri",
    "Same day court marriage Multan",
    "Nikah Registrar Multan District Courts",
    "Legal marriage registration Multan",
  ],
});

const MULTAN_ZONES = [
  "District Courts & Katcheri Road",
  "Multan Cantt & Abdali Road",
  "Gulgasht Colony & Bosan Road",
  "Model Town & New Multan",
  "DHA Multan",
  "Wapda Town",
];

const LEGAL_PILLARS = [
  {
    icon: Scale,
    title: "Valid Under MFLO 1961",
    description:
      "Contracted with free adult consent (18+ CNICs), agreed Haq Mehr, and two adult Muslim witnesses under Pakistani family law.",
  },
  {
    icon: Clock,
    title: "Completed in 1–2 Hours",
    description:
      "No courtroom waiting. Your Nikah Khutbah, Affidavit of Free Will, and Nikah Nama signing take place the same day in a registrar office.",
  },
  {
    icon: FileText,
    title: "MCB & Multan UC Register",
    description:
      "Recorded in the Multan Cantonment Board (MCB) or Metropolitan Corporation Multan Union Council register for NADRA MRC.",
  },
  {
    icon: Lock,
    title: "Private & Discreet Chambers",
    description:
      "Calm, confidential legal chambers near Katcheri Road, Multan Cantt, and Gulgasht Colony.",
  },
];

const MULTAN_COURT_FAQS = [
  {
    question: "Where does Court Marriage take place in Multan?",
    answer:
      "Court Marriage in Multan takes place in a licensed Nikah Registrar's office or family advocate's chamber—commonly near Katcheri Road, Multan Cantt, or Gulgasht—not in an open courtroom.",
  },
  {
    question: "What documents are needed for Court Marriage in Multan?",
    answer:
      "You need original valid CNICs of the bride and groom (18+), original CNICs of two adult Muslim witnesses, passport-sized photographs where required, and a Divorce or Death Certificate if previously married.",
  },
  {
    question: "How is NADRA MRC issued after Court Marriage in Multan?",
    answer:
      "After your Nikah Nama is entered into the Multan Cantonment Board (MCB) or Metropolitan Corporation Multan Union Council register, you can collect your computerized NADRA Marriage Registration Certificate.",
  },
  {
    question: "Can witnesses be colleagues or friends in Multan?",
    answer:
      "Yes. Any two adult, sane Muslim witnesses with valid original CNICs can witness the Nikah and sign the official register.",
  },
  {
    question: "How long does Court Marriage take in Multan?",
    answer:
      "With valid 18+ CNICs and two adult witnesses present, the Nikah ceremony, Affidavit of Free Will, and Nikah Nama signing take around 1 to 2 hours on the same day.",
  },
  {
    question: "Is a Court Marriage in Multan valid for overseas spouse visas?",
    answer:
      "Yes. The official Urdu Nikah Nama entered in the MCB or Multan Union Council register produces a computerized NADRA MRC eligible for MoFA and embassy attestation.",
  },
];

async function MultanCourtProvidersSection() {
  const providers = await getCourtMarriageProvidersWithCityFallback("Multan");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="COURT_MARRIAGE"
      initialCity="Multan"
      hideCityFilter
    />
  );
}

export default function CourtMarriageMultanPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Court Marriage", path: "/court-marriage" },
      { name: "Multan", path: "/court-marriage/multan" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Court Marriage & Legal Nikah Registration in Multan",
      serviceType: "Same-Day Legal Court Marriage Registration",
      areaServed: { "@type": "City", name: "Multan" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/court-marriage/multan`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MULTAN_COURT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How Court Marriage Works in Multan",
      description:
        "Same-day legal Court Marriage registration steps in Multan with MCB or Metropolitan Corporation Multan Union Council filing.",
      steps: [
        {
          name: "Verify CNICs & Witnesses",
          text: "Present original 18+ CNICs for both partners and two adult Muslim witnesses.",
        },
        {
          name: "Sign Affidavit & Nikah Nama",
          text: "Complete the Affidavit of Free Will and four-part Punjab Nikah Nama in a private chamber near Katcheri Road or Multan Cantt.",
        },
        {
          name: "Register with MCB or Multan UC",
          text: "Enter the signed Nikah Nama in the Multan Cantonment Board or Multan UC register for NADRA MRC.",
        },
      ],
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
            { label: "Court Marriage", href: "/court-marriage" },
            { label: "Multan" },
          ]}
          badge="Multan Court Marriage"
          title="Court Marriage in Multan"
          description="Connect with verified Nikah Registrars in Multan for discreet, same-day legal marriage registration near Katcheri Road, Multan Cantt, Gulgasht, and DHA Multan."
          imageSrc="/images/court-islamabad.webp"
          imageAlt="Official registrar office desk for Court Marriage registration in Multan"
          primaryCta={{ label: "View Multan Registrars", href: "#providers" }}
          secondaryCta={{ label: "Required Documents", href: "#checklist" }}
        />

        {/* AEO Quick Summary & Punjab/MCB Court Marriage Rules */}
        <AeoSummaryTable
          headingId="multan-court-summary"
          eyebrow="Multan Court Marriage At a Glance"
          title="Court Marriage Requirements & Registration in Multan"
          directAnswer="A Court Marriage in Multan takes 1 to 2 hours in a licensed Nikah Registrar's private office near Katcheri Road, Multan Cantt, or Gulgasht. Both partners (18+) sign an Affidavit of Free Will and the Punjab Nikah Nama before two witnesses, followed by MCB or Multan Union Council registration."
          rows={[
            { label: "Location", value: "Private Registrar Chamber (Katcheri Road, Multan Cantt, Gulgasht)" },
            { label: "Completion Time", value: "1 to 2 hours (Same-day Nikah Nama)" },
            { label: "Minimum Age", value: "18+ years with valid original CNIC" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "Registration Authority", value: "Multan Cantonment Board (MCB) or Metropolitan Corporation Multan UC" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Multan & Punjab Court Marriage Rules",
            details: [
              "Protected under Section 5 of MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "Multan Cantt registrations go through MCB while city wards register through Metropolitan Corporation Multan UCs.",
              "Official Union Council Divorce or Death Certificate is required if either partner was previously married.",
            ],
          }}
        />

        {/* Legal Pillars */}
        <section className="border-b border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                MFLO 1961 Compliance
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Private Court Marriage: Katcheri Road, Multan Cantt &amp; Gulgasht
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LEGAL_PILLARS.map((item) => {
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
                Registrar Chamber Locations in Multan
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {MULTAN_ZONES.map((zone) => (
                  <span
                    key={zone}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-3 py-1.5 text-xs font-medium text-brand-ink"
                  >
                    <MapPin className="h-3 w-3 text-brand-accent-ink" />
                    {zone}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Verified Multan Court Marriage Providers */}
        <section id="providers" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Multan Legal Registrars
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                  Verified Court Marriage Registrars in Multan
                </h2>
              </div>
              <Link
                href="/court-marriage#providers"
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
                <MultanCourtProvidersSection />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Checklist & Cross-Links */}
        <section
          id="checklist"
          className="border-t border-brand-border bg-brand-surface py-12 sm:py-16"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
                Multan Court Marriage Document Checklist
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs of both bride and groom (18+ years).",
                  "Original CNICs of two adult, sane Muslim witnesses attending in Multan.",
                  "Four passport-sized photographs each for Affidavit & Union Council filing.",
                  "NADRA Divorce Certificate or Death Certificate if previously married.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-brand-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{item}</span>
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
                  Need a home/marquee Nikah in Multan or court marriage in
                  another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/traditional-nikah/multan"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Traditional Nikah Khawan in Multan</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/court-marriage/lahore"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Lahore</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/court-marriage/faisalabad"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Faisalabad</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/online-nikah"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Online Nikah Services</span>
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
              Multan Court Marriage FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MULTAN_COURT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
