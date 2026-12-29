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
  title: "Court Marriage in Karachi — Procedure, Fees & Registration",
  description:
    "Arrange a discreet, same-day Court Marriage in Karachi with verified Nikah Registrars in Clifton, DHA, Saddar, City Courts, and Gulshan under MFLO 1961 & Sindh law.",
  path: "/court-marriage/karachi",
  keywords: [
    "Court Marriage in Karachi",
    "Court Marriage Karachi Clifton DHA",
    "Same day court marriage Karachi",
    "Nikah Registrar Karachi City Courts",
    "Sindh Court Marriage requirements",
  ],
});

const KARACHI_ZONES = [
  "Clifton & DHA Phases 1–8",
  "Saddar & City Courts Vicinity",
  "PECHS & Shahrah-e-Faisal",
  "Gulshan-e-Iqbal & Jauhar",
  "North Nazimabad",
  "Malir Cantt",
];

const LEGAL_PILLARS = [
  {
    icon: Scale,
    title: "Strictly 18+ Under Sindh Law",
    description:
      "In compliance with the Sindh Child Marriage Restraint Act and MFLO 1961, both partners must be at least 18 years old with valid CNICs.",
  },
  {
    icon: Clock,
    title: "Same-Day Chamber Execution",
    description:
      "Your Nikah Khutbah, Affidavit of Free Will, and official Nikah Nama signing are completed within 1–2 hours in a registrar's office.",
  },
  {
    icon: FileText,
    title: "TMC / CBC Register & MRC",
    description:
      "Logged in your Karachi Town Municipal Corporation (TMC) or Clifton Cantonment Board (CBC) register for NADRA MRC issuance.",
  },
  {
    icon: Lock,
    title: "Confidential & Dignified",
    description:
      "Conducted privately in professional advocate or registrar chambers across Clifton, DHA, and Shahrah-e-Faisal.",
  },
];

const KARACHI_COURT_FAQS = [
  {
    question: "What is the minimum age for Court Marriage in Karachi?",
    answer:
      "Under the Sindh Child Marriage Restraint Act, both the bride and groom must be at least 18 years old and hold valid original CNICs or NICOPs.",
  },
  {
    question: "Do we have to appear before a judge for Court Marriage in Karachi?",
    answer:
      "No. Court Marriage in Karachi is conducted in a licensed Nikah Registrar's chamber or family advocate's office with two adult witnesses, not in an open courtroom.",
  },
  {
    question: "How do we get the NADRA Marriage Certificate after Court Marriage in Karachi?",
    answer:
      "After the Nikah Nama is signed and registered in the relevant Karachi TMC Union Council or Clifton Cantonment Board (CBC) register, you can apply for the computerized NADRA MRC.",
  },
  {
    question: "Can witnesses be friends or colleagues in Karachi?",
    answer:
      "Yes. Any two adult, sane Muslim witnesses with valid original CNICs can witness the ceremony and sign the Nikah register.",
  },
  {
    question: "What documents are needed for Court Marriage in Karachi?",
    answer:
      "You need original 18+ CNICs of the bride and groom, original CNICs of two adult Muslim witnesses, four passport-sized photos each, and a Divorce or Death Certificate if previously married.",
  },
  {
    question: "Is Court Marriage in Karachi private and confidential?",
    answer:
      "Yes. The Nikah, Affidavit of Free Will, and register signing take place privately inside a licensed registrar or family advocate chamber in Clifton, DHA, or Saddar.",
  },
];

async function KarachiCourtProvidersSection() {
  const providers = await getCourtMarriageProvidersWithCityFallback("Karachi");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="COURT_MARRIAGE"
      initialCity="Karachi"
      hideCityFilter
    />
  );
}

export default function CourtMarriageKarachiPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Court Marriage", path: "/court-marriage" },
      { name: "Karachi", path: "/court-marriage/karachi" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Court Marriage & Legal Nikah Registration in Karachi",
      serviceType: "Same-Day Legal Court Marriage Registration",
      areaServed: { "@type": "City", name: "Karachi" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/court-marriage/karachi`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: KARACHI_COURT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How Court Marriage Works in Karachi",
      description:
        "Same-day legal Court Marriage registration steps in Karachi under MFLO 1961 and the Sindh Child Marriage Restraint Act.",
      steps: [
        {
          name: "Verify 18+ CNICs & Witnesses",
          text: "Confirm strictly 18+ original CNICs for both bride and groom and two adult Muslim witnesses.",
        },
        {
          name: "Execute Affidavit & Nikah Nama",
          text: "Sign the Affidavit of Free Will and official Urdu Nikah Nama in a private Clifton, DHA, or Saddar chamber.",
        },
        {
          name: "Register with TMC or CBC",
          text: "Record the marriage in your Karachi TMC Union Council or Clifton Cantonment Board register for NADRA MRC.",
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
            { label: "Karachi" },
          ]}
          badge="Karachi Court Marriage"
          title="Court Marriage in Karachi"
          description="Connect with verified Nikah Registrars in Karachi for same-day legal marriage registration across Clifton, DHA, Saddar, PECHS, and Gulshan—fully compliant with Sindh law and MFLO 1961."
          imageSrc="/images/court-karachi.webp"
          imageAlt="Private family law chamber desk in Karachi for legal marriage registration"
          primaryCta={{ label: "View Karachi Registrars", href: "#providers" }}
          secondaryCta={{ label: "Required Documents", href: "#checklist" }}
        />

        {/* AEO Quick Summary & Sindh Court Marriage Rules */}
        <AeoSummaryTable
          headingId="karachi-court-summary"
          eyebrow="Karachi Court Marriage At a Glance"
          title="Court Marriage Requirements & Registration in Karachi"
          directAnswer="A Court Marriage in Karachi takes 1 to 2 hours in a licensed Nikah Registrar's private office in Clifton, DHA, Saddar, or PECHS. Under the Sindh Child Marriage Restraint Act, both partners must be strictly 18+ with valid CNICs. After signing the Affidavit of Free Will and Nikah Nama before two witnesses, it is registered with TMC or CBC."
          rows={[
            { label: "Location", value: "Private Registrar Chamber (Clifton, DHA, Saddar, PECHS)" },
            { label: "Completion Time", value: "1 to 2 hours (Same-day Nikah Nama)" },
            { label: "Minimum Age (Sindh)", value: "Strictly 18+ years for both bride and groom" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "Registration Authority", value: "Karachi TMC Union Council or Clifton Cantonment Board (CBC)" },
          ]}
          regulationNote={{
            lawName: "Sindh Provincial Law",
            title: "Karachi & Sindh Court Marriage Rules",
            details: [
              "Strictly governed by the Sindh Child Marriage Restraint Act 2013—zero exceptions below age 18 for either partner.",
              "Both partners execute an Affidavit of Free Will confirming voluntary adult consent.",
              "Official TMC or CBC register entry enables computerized NADRA Marriage Registration Certificate (MRC) issuance.",
            ],
          }}
        />

        {/* Legal Pillars */}
        <section className="border-b border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Sindh Law & MFLO 1961
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Discreet Court Marriage: Clifton, DHA, Saddar &amp; PECHS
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
                Chamber Locations Across Karachi
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {KARACHI_ZONES.map((zone) => (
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

        {/* Verified Karachi Court Marriage Providers */}
        <section id="providers" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Karachi Legal Registrars
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                  Verified Court Marriage Registrars in Karachi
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
                <KarachiCourtProvidersSection />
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
                Karachi Court Marriage Document Checklist
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs of both bride and groom (strictly 18+ under Sindh law).",
                  "Original CNICs of two adult, sane Muslim witnesses present in Karachi.",
                  "Four passport-sized photographs each (for Affidavit & UC record).",
                  "Official Divorce Certificate or Death Certificate if previously married.",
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
                  Explore Other Cities & Services
                </h2>
                <p className="mt-2 text-sm text-brand-ink-secondary">
                  Looking for a Traditional Nikah in Karachi or court marriage
                  in another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/traditional-nikah/karachi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Traditional Nikah Khawan in Karachi</span>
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
                    href="/court-marriage/islamabad"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Islamabad</span>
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
              Karachi Court Marriage FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={KARACHI_COURT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
