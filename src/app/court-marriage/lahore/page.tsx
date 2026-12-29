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
  title: "Court Marriage in Lahore — Procedure, Fees & Registration",
  description:
    "Connect with verified Nikah Registrars for fast, private, same-day Court Marriage in Lahore near Aiwan-e-Adl, Gulberg, Model Town, Cantt, and DHA under MFLO 1961.",
  path: "/court-marriage/lahore",
  keywords: [
    "Court Marriage in Lahore",
    "Court Marriage Lahore fees and documents",
    "Same day court marriage Lahore",
    "Nikah Registrar Lahore Aiwan-e-Adl",
    "Legal marriage registration Lahore",
  ],
});

const LAHORE_ZONES = [
  "Aiwan-e-Adl & Mall Road",
  "Gulberg II & III",
  "Model Town & Garden Town",
  "Lahore Cantt & Cavalry Ground",
  "DHA Lahore Phases 1–6",
  "Johar Town & Thokar Niaz Baig",
];

const LEGAL_PILLARS = [
  {
    icon: Scale,
    title: "Valid Under MFLO 1961",
    description:
      "Contracted with free adult consent (18+ CNICs), agreed Haq Mehr, and two adult Muslim witnesses in full compliance with Pakistani family law.",
  },
  {
    icon: Clock,
    title: "Completed in 1–2 Hours",
    description:
      "No courtroom waiting. The Nikah Khutbah, Affidavit of Free Will, and Nikah Nama signing are completed the same day in a private chamber.",
  },
  {
    icon: FileText,
    title: "MCL / LCB Register & MRC",
    description:
      "Entered directly into the Metropolitan Corporation Lahore (MCL) Union Council or Lahore Cantonment Board (LCB) register for NADRA MRC.",
  },
  {
    icon: Lock,
    title: "Private & Discreet Chambers",
    description:
      "Calm, confidential office environment in Gulberg, Model Town, or near Session Courts with zero unnecessary public exposure.",
  },
];

const LAHORE_COURT_FAQS = [
  {
    question: "Where does a Court Marriage take place in Lahore?",
    answer:
      "A Court Marriage in Lahore takes place in a licensed Nikah Registrar's office or family advocate's chamber—commonly in Gulberg, Model Town, Cantt, or near Aiwan-e-Adl—rather than inside an open courtroom.",
  },
  {
    question: "What documents are required for Court Marriage in Lahore?",
    answer:
      "You need original valid CNICs of the bride and groom, original CNICs of two adult Muslim witnesses, passport-sized photographs if required by the ward, and a Divorce/Death Certificate if either partner was previously married.",
  },
  {
    question: "How long does it take to get the Nikah Nama and NADRA MRC in Lahore?",
    answer:
      "The signed Urdu Nikah Nama and Affidavit of Free Will are handed over the same day within 1–2 hours. The computerized NADRA Marriage Registration Certificate (MRC) is issued afterward through your Lahore Union Council or LCB.",
  },
  {
    question: "Is parental presence mandatory for adult Court Marriage in Lahore?",
    answer:
      "Under Pakistani law, an adult, sound-minded Muslim woman and man (18+) can contract marriage with their own free consent without requiring a Wali's signature, provided two adult witnesses are present.",
  },
  {
    question: "What is the Affidavit of Free Will in Lahore Court Marriage?",
    answer:
      "It is a sworn statement on judicial stamp paper signed by the bride and groom before an Oath Commissioner confirming voluntary 18+ consent without coercion.",
  },
  {
    question: "Can a Court Marriage in Lahore be used for a foreign spouse visa?",
    answer:
      "Yes. Your signed Punjab Nikah Nama is entered into the MCL or LCB Union Council register to issue a computerized NADRA MRC, which is valid for MoFA attestation and foreign embassies.",
  },
];

async function LahoreCourtProvidersSection() {
  const providers = await getCourtMarriageProvidersWithCityFallback("Lahore");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="COURT_MARRIAGE"
      initialCity="Lahore"
      hideCityFilter
    />
  );
}

export default function CourtMarriageLahorePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Court Marriage", path: "/court-marriage" },
      { name: "Lahore", path: "/court-marriage/lahore" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Court Marriage & Legal Nikah Registration in Lahore",
      serviceType: "Same-Day Legal Court Marriage Registration",
      areaServed: { "@type": "City", name: "Lahore" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/court-marriage/lahore`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LAHORE_COURT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How Court Marriage Works in Lahore",
      description:
        "Same-day legal Court Marriage registration steps in Lahore with a licensed Nikah Registrar under MFLO 1961.",
      steps: [
        {
          name: "Verify CNICs & Two Witnesses",
          text: "Confirm 18+ original CNICs for both partners and two adult Muslim witnesses.",
        },
        {
          name: "Sign Affidavit of Free Will & Nikah Nama",
          text: "Complete the Nikah Khutbah, Affidavit of Free Will, and four-part Punjab Nikah Nama in a private registrar chamber.",
        },
        {
          name: "Register with MCL or LCB",
          text: "Enter the signed Nikah Nama in the Lahore Union Council or LCB register to obtain your NADRA MRC.",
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
            { label: "Lahore" },
          ]}
          badge="Lahore Court Marriage"
          title="Court Marriage in Lahore"
          description="Arrange a private, legally registered Court Marriage in Lahore with verified Nikah Registrars near Aiwan-e-Adl, Gulberg, Model Town, Cantt, and DHA—complete with official Nikah Nama and Union Council entry."
          imageSrc="/images/court-lahore.webp"
          imageAlt="Official Nikah register and fountain pen on a Lahore advocate chamber desk"
          primaryCta={{ label: "View Lahore Registrars", href: "#providers" }}
          secondaryCta={{ label: "Required Documents", href: "#checklist" }}
        />

        {/* AEO Quick Summary & Punjab Court Marriage Rules */}
        <AeoSummaryTable
          headingId="lahore-court-summary"
          eyebrow="Lahore Court Marriage At a Glance"
          title="Court Marriage Requirements & Registration in Lahore"
          directAnswer="A Court Marriage in Lahore is completed within 1 to 2 hours in a licensed Nikah Registrar's chamber near Aiwan-e-Adl, Gulberg, Model Town, or Cantt—not inside an open courtroom. Both partners (18+) sign an Affidavit of Free Will and the Punjab Nikah Nama before two adult witnesses, followed by MCL or LCB registration."
          rows={[
            { label: "Location", value: "Private Registrar Chamber (Gulberg, Model Town, Cantt, Aiwan-e-Adl)" },
            { label: "Completion Time", value: "1 to 2 hours (Same-day Nikah Nama)" },
            { label: "Minimum Age", value: "18+ years with valid original CNIC" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "Registration Authority", value: "MCL Union Council or Lahore Cantonment Board (LCB)" },
          ]}
          regulationNote={{
            lawName: "Punjab Marriage Law",
            title: "Lahore & Punjab Court Marriage Rules",
            details: [
              "Protected under Section 5 of MFLO 1961 and adult free consent principles recognized by Pakistani courts.",
              "A Wali's signature is not legally required for an adult Muslim woman (18+) contracting marriage with free consent.",
              "Previously married applicants must attach an official Union Council Divorce Certificate or Death Certificate.",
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
                Private Court Marriage: Aiwan-e-Adl, Gulberg, Model Town &amp; Cantt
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
                Registrar Chamber Locations in Lahore
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {LAHORE_ZONES.map((zone) => (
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

        {/* Verified Lahore Court Marriage Providers */}
        <section id="providers" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Lahore Legal Registrars
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                  Verified Court Marriage Registrars in Lahore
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
                <LahoreCourtProvidersSection />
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
                Lahore Court Marriage Document Checklist
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs of both bride and groom (18+ years).",
                  "Original CNICs of two adult, sane Muslim witnesses attending in Lahore.",
                  "Four passport-sized photographs of the bride and groom (where required by UC).",
                  "NADRA Divorce Certificate or Death Certificate if either partner was previously married.",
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
                  Need a home/marquee Nikah in Lahore or court marriage in
                  another city?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/traditional-nikah/lahore"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Traditional Nikah Khawan in Lahore</span>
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
              Lahore Court Marriage FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={LAHORE_COURT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
