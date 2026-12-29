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
  title: "Court Marriage in Islamabad — Procedure, Fees & Registration",
  description:
    "Book a verified Nikah Registrar for fast, private Court Marriage in Islamabad across F-8 Markaz, G-10, Blue Area, and DHA—with ICT Union Council & MoFA-ready Nikah Nama.",
  path: "/court-marriage/islamabad",
  keywords: [
    "Court Marriage in Islamabad",
    "Court Marriage F-8 Islamabad",
    "Same day court marriage Islamabad",
    "Nikah Registrar Islamabad ICT",
    "MoFA attestation marriage certificate Islamabad",
  ],
});

const ISLAMABAD_ZONES = [
  "F-8 Markaz & District Courts",
  "Blue Area & F-7",
  "G-10 & G-11 Markaz",
  "E-11 & F-11",
  "DHA Islamabad",
  "Bahria Town & Bahria Enclave",
];

const LEGAL_PILLARS = [
  {
    icon: Scale,
    title: "ICT & MFLO 1961 Compliant",
    description:
      "Contracted with free adult consent (18+ CNICs/passports), agreed Haq Mehr, and two adult Muslim witnesses under Islamabad Capital Territory law.",
  },
  {
    icon: Clock,
    title: "Same-Day Office Execution",
    description:
      "Complete your Nikah, Affidavit of Free Will, and official register signatures within 1–2 hours in a private registrar chamber.",
  },
  {
    icon: FileText,
    title: "NADRA MRC & MoFA Ready",
    description:
      "Registered in the Islamabad ICT Union Council so you can obtain your NADRA MRC and proceed smoothly to MoFA or embassy attestation.",
  },
  {
    icon: Lock,
    title: "Private & Discreet Setting",
    description:
      "Calm, confidential office spaces in F-8, Blue Area, or G-10 with clear step-by-step documentation guidance.",
  },
];

const ISLAMABAD_COURT_FAQS = [
  {
    question: "Where are Court Marriages conducted in Islamabad?",
    answer:
      "Court Marriages in Islamabad are conducted in licensed Nikah Registrar offices or family advocate chambers in F-8 Markaz, Blue Area, G-10, and nearby commercial centers—not inside an open courtroom.",
  },
  {
    question: "Can overseas Pakistanis or foreign nationals do Court Marriage in Islamabad?",
    answer:
      "Yes, if both partners are physically present in Islamabad with valid CNICs, NICOPs, or passports (plus visa/entry stamps where applicable) and two adult Muslim witnesses. If one partner is abroad, an Online Nikah is the right option.",
  },
  {
    question: "Is the Islamabad Nikah Nama valid for MoFA and Embassy attestation?",
    answer:
      "Yes. Once your Nikah Nama is entered into the Islamabad Capital Territory (ICT) Union Council register and your computerized NADRA MRC is issued, both documents are eligible for Ministry of Foreign Affairs (MoFA) and embassy attestation.",
  },
  {
    question: "How much time does Court Marriage take in Islamabad?",
    answer:
      "With pre-verified CNICs and two witnesses present, the Nikah ceremony and official paperwork typically take 1 to 2 hours on the same day.",
  },
  {
    question: "What documents are required for Court Marriage in Islamabad?",
    answer:
      "You need original 18+ CNICs (or passports/NICOPs), original CNICs of two adult Muslim witnesses, four passport-sized photos each, and a Divorce or Death Certificate if previously married.",
  },
  {
    question: "Is a Wali's signature required for an adult woman's Court Marriage in Islamabad?",
    answer:
      "No. Under Pakistani family law, an adult, sound-minded Muslim woman (18+) can contract marriage with her own free consent, supported by an Affidavit of Free Will and two witnesses.",
  },
];

async function IslamabadCourtProvidersSection() {
  const providers = await getCourtMarriageProvidersWithCityFallback("Islamabad");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="COURT_MARRIAGE"
      initialCity="Islamabad"
      hideCityFilter
    />
  );
}

export default function CourtMarriageIslamabadPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Court Marriage", path: "/court-marriage" },
      { name: "Islamabad", path: "/court-marriage/islamabad" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Court Marriage & Legal Nikah Registration in Islamabad",
      serviceType: "Same-Day Legal Court Marriage Registration",
      areaServed: { "@type": "City", name: "Islamabad" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/court-marriage/islamabad`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ISLAMABAD_COURT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How Court Marriage Works in Islamabad",
      description:
        "Same-day legal Court Marriage registration steps in Islamabad with ICT Union Council filing and MoFA attestation readiness.",
      steps: [
        {
          name: "Verify CNICs / Passports & Witnesses",
          text: "Present valid 18+ CNICs, NICOPs, or passports for both partners and two adult Muslim witnesses.",
        },
        {
          name: "Complete Nikah Nama & Affidavit",
          text: "Sign the Affidavit of Free Will and official Nikah Nama in a private F-8 Markaz, Blue Area, or G-10 chamber.",
        },
        {
          name: "ICT Filing & NADRA MRC",
          text: "Register with the Islamabad Capital Territory (ICT) Union Council for NADRA MRC and optional MoFA attestation.",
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
            { label: "Islamabad" },
          ]}
          badge="Islamabad Court Marriage"
          title="Court Marriage in Islamabad"
          description="Connect with verified Nikah Registrars in Islamabad for discreet, same-day legal marriage registration across F-8 Markaz, Blue Area, G-10, and DHA—with ICT Union Council & MoFA-ready paperwork."
          imageSrc="/images/court-islamabad.webp"
          imageAlt="Upscale Islamabad registrar office desk with emerald marriage certificate folder"
          primaryCta={{
            label: "View Islamabad Registrars",
            href: "#providers",
          }}
          secondaryCta={{ label: "Required Documents", href: "#checklist" }}
        />

        {/* AEO Quick Summary & ICT Court Marriage Rules */}
        <AeoSummaryTable
          headingId="islamabad-court-summary"
          eyebrow="Islamabad Court Marriage At a Glance"
          title="Court Marriage Requirements & Registration in Islamabad"
          directAnswer="A Court Marriage in Islamabad is completed in 1 to 2 hours in a licensed Nikah Registrar's chamber in F-8 Markaz, Blue Area, or G-10. Both partners (18+) sign an Affidavit of Free Will and the official Nikah Nama before two witnesses, followed by ICT Union Council registration for NADRA MRC and MoFA attestation."
          rows={[
            { label: "Location", value: "Private Registrar Chamber (F-8 Markaz, Blue Area, G-10)" },
            { label: "Completion Time", value: "1 to 2 hours (Same-day Nikah Nama)" },
            { label: "Minimum Age", value: "18+ years with valid CNIC, NICOP, or Passport" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "Embassy / MoFA Ready", value: "Yes — ICT Union Council & NADRA MRC eligible for MoFA" },
          ]}
          regulationNote={{
            lawName: "Federal / ICT Law",
            title: "Islamabad (ICT) Court Marriage Rules",
            details: [
              "Governed by MFLO 1961 within Islamabad Capital Territory (ICT) Union Council jurisdiction.",
              "Overseas Pakistanis and foreign nationals must provide valid passports and visa/NICOP verification.",
              "Once NADRA MRC is issued, both the Urdu Nikah Nama and MRC can be attested by MoFA in Islamabad for visa use.",
            ],
          }}
        />

        {/* Legal Pillars */}
        <section className="border-b border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                ICT & MoFA Ready
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Official Court Marriage: F-8 Markaz, Blue Area &amp; G-10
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
                Chamber Locations Across Islamabad
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ISLAMABAD_ZONES.map((zone) => (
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

        {/* Verified Islamabad Court Marriage Providers */}
        <section id="providers" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Islamabad Legal Registrars
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                  Verified Court Marriage Registrars in Islamabad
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
                <IslamabadCourtProvidersSection />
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
                Islamabad Court Marriage Document Checklist
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs, NICOPs, or passports of both bride and groom (18+).",
                  "Original CNICs of two adult, sane Muslim witnesses attending in Islamabad.",
                  "Four passport-sized photographs each for Affidavit & ICT Union Council filing.",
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
                  Looking for a Traditional Nikah in Islamabad or court marriage
                  in another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/traditional-nikah/islamabad"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Traditional Nikah Khawan in Islamabad</span>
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
                    href="/court-marriage/karachi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Karachi</span>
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
              Islamabad Court Marriage FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={ISLAMABAD_COURT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
