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
  title: "Court Marriage in Faisalabad — Procedure, Fees & Registration",
  description:
    "Connect with verified Nikah Registrars for fast, discreet Court Marriage in Faisalabad near District Courts, Civil Lines, D Ground, Peoples Colony, and Madina Town under MFLO 1961.",
  path: "/court-marriage/faisalabad",
  keywords: [
    "Court Marriage in Faisalabad",
    "Court Marriage Faisalabad Civil Lines",
    "Same day court marriage Faisalabad",
    "Nikah Registrar Faisalabad District Courts",
    "Legal marriage registration Faisalabad",
  ],
});

const FAISALABAD_ZONES = [
  "District Courts & Civil Lines",
  "D Ground & Peoples Colony",
  "Madina Town & Susan Road",
  "Kohinoor City & Canal Road",
  "Samanabad & Gulberg",
  "Wapda City",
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
    title: "Same-Day Chamber Execution",
    description:
      "Your Nikah Khutbah, Affidavit of Free Will, and official Nikah Nama signing are completed in 1–2 hours without courtroom delays.",
  },
  {
    icon: FileText,
    title: "Faisalabad UC & NADRA MRC",
    description:
      "Recorded directly into your Municipal Corporation Faisalabad Union Council register for computerized NADRA MRC issuance.",
  },
  {
    icon: Lock,
    title: "Private & Confidential",
    description:
      "Quiet, professional office environment in Civil Lines, D Ground, or Madina Town with clear legal paperwork.",
  },
];

const FAISALABAD_COURT_FAQS = [
  {
    question: "Where does Court Marriage take place in Faisalabad?",
    answer:
      "Court Marriage in Faisalabad takes place in a licensed Nikah Registrar's office or family advocate's chamber—commonly near Civil Lines, District Courts, D Ground, or Madina Town—not inside an open courtroom.",
  },
  {
    question: "What documents are required for Court Marriage in Faisalabad?",
    answer:
      "Both partners need original valid CNICs (18+), two adult Muslim witnesses with original CNICs, passport-sized photographs where required, and a Divorce or Death Certificate if previously married.",
  },
  {
    question: "How long does it take to get the Nikah Nama in Faisalabad?",
    answer:
      "Once CNICs and witnesses are verified, the Nikah ceremony and signed four-part Urdu Nikah Nama are completed within 1–2 hours on the same day.",
  },
  {
    question: "Is the Faisalabad Court Marriage Nikah Nama valid for NADRA MRC?",
    answer:
      "Yes. Your Nikah Registrar enters the marriage into the official Union Council register so you can collect your computerized NADRA Marriage Registration Certificate (MRC).",
  },
  {
    question: "Are two witnesses mandatory for Court Marriage in Faisalabad?",
    answer:
      "Yes. Two adult, sane Muslim witnesses with valid original CNICs must be physically present in the registrar's chamber to witness the marriage and sign the Nikah register.",
  },
  {
    question: "Is Court Marriage in Faisalabad conducted privately?",
    answer:
      "Yes. The ceremony and Affidavit of Free Will signing take place discreetly inside a licensed Nikah Registrar or family advocate chamber near Civil Lines or D Ground.",
  },
];

async function FaisalabadCourtProvidersSection() {
  const providers = await getCourtMarriageProvidersWithCityFallback("Faisalabad");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="COURT_MARRIAGE"
      initialCity="Faisalabad"
      hideCityFilter
    />
  );
}

export default function CourtMarriageFaisalabadPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Court Marriage", path: "/court-marriage" },
      { name: "Faisalabad", path: "/court-marriage/faisalabad" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Court Marriage & Legal Nikah Registration in Faisalabad",
      serviceType: "Same-Day Legal Court Marriage Registration",
      areaServed: { "@type": "City", name: "Faisalabad" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/court-marriage/faisalabad`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAISALABAD_COURT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How Court Marriage Works in Faisalabad",
      description:
        "Same-day legal Court Marriage registration steps in Faisalabad with Municipal Corporation Union Council filing.",
      steps: [
        {
          name: "Verify CNICs & Witnesses",
          text: "Present original 18+ CNICs for both partners and two adult Muslim witnesses.",
        },
        {
          name: "Sign Affidavit & Nikah Nama",
          text: "Complete the Affidavit of Free Will and four-part Punjab Nikah Nama in a private chamber near Civil Lines or D Ground.",
        },
        {
          name: "Register with Faisalabad UC",
          text: "Enter the signed Nikah Nama in the Municipal Corporation Faisalabad Union Council register for NADRA MRC.",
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
            { label: "Faisalabad" },
          ]}
          badge="Faisalabad Court Marriage"
          title="Court Marriage in Faisalabad"
          description="Connect with verified Nikah Registrars in Faisalabad for private, same-day legal marriage registration near Civil Lines, District Courts, D Ground, Peoples Colony, and Madina Town."
          imageSrc="/images/court-lahore.webp"
          imageAlt="Official Nikah register and fountain pen on a Faisalabad legal chamber desk"
          primaryCta={{
            label: "View Faisalabad Registrars",
            href: "#providers",
          }}
          secondaryCta={{ label: "Required Documents", href: "#checklist" }}
        />

        {/* AEO Quick Summary & Punjab Court Marriage Rules */}
        <AeoSummaryTable
          headingId="faisalabad-court-summary"
          eyebrow="Faisalabad Court Marriage At a Glance"
          title="Court Marriage Requirements & Registration in Faisalabad"
          directAnswer="A Court Marriage in Faisalabad is completed within 1 to 2 hours in a licensed Nikah Registrar's private office near Civil Lines, District Courts, D Ground, or Madina Town. Both partners (18+) sign an Affidavit of Free Will and the Punjab Nikah Nama before two witnesses, followed by Union Council registration."
          rows={[
            { label: "Location", value: "Private Registrar Chamber (Civil Lines, D Ground, Madina Town)" },
            { label: "Completion Time", value: "1 to 2 hours (Same-day Nikah Nama)" },
            { label: "Minimum Age", value: "18+ years with valid original CNIC" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "Registration Authority", value: "Municipal Corporation Faisalabad (MCF) Union Council" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Faisalabad & Punjab Court Marriage Rules",
            details: [
              "Governed by Section 5 of MFLO 1961 and the Punjab Marriage Restraint (Amendment) Act 2015.",
              "Adult partners (18+) contract marriage with free consent; no Wali signature is legally required.",
              "Union Council entry enables immediate application for a computerized NADRA Marriage Registration Certificate.",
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
                Private Court Marriage: Civil Lines, D Ground &amp; Madina Town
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
                Registrar Chamber Locations in Faisalabad
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {FAISALABAD_ZONES.map((zone) => (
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

        {/* Verified Faisalabad Court Marriage Providers */}
        <section id="providers" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Faisalabad Legal Registrars
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                  Verified Court Marriage Registrars in Faisalabad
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
                <FaisalabadCourtProvidersSection />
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
                Faisalabad Court Marriage Document Checklist
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs of both bride and groom (18+ years).",
                  "Original CNICs of two adult, sane Muslim witnesses attending in Faisalabad.",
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
                  Need a home/marquee Nikah in Faisalabad or court marriage in
                  another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/traditional-nikah/faisalabad"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Traditional Nikah Khawan in Faisalabad</span>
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
                    href="/court-marriage/multan"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Multan</span>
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
              Faisalabad Court Marriage FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={FAISALABAD_COURT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
