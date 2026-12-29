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
  title: "Court Marriage in Rawalpindi — Procedure, Fees & Registration",
  description:
    "Arrange a fast, private Court Marriage in Rawalpindi with verified Nikah Registrars near District Courts, Saddar, Chaklala, Satellite Town, and Bahria Town under MFLO 1961.",
  path: "/court-marriage/rawalpindi",
  keywords: [
    "Court Marriage in Rawalpindi",
    "Court Marriage Rawalpindi Saddar District Courts",
    "Same day court marriage Rawalpindi",
    "Nikah Registrar Rawalpindi RCB",
    "Legal marriage registration Rawalpindi",
  ],
});

const RAWALPINDI_ZONES = [
  "District Courts & Katcheri Chowk",
  "Saddar & Rawalpindi Cantt",
  "Chaklala Scheme III",
  "Satellite Town & Murree Road",
  "Bahria Town Phases 1–8",
  "DHA Rawalpindi",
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
      "No courtroom delays. Your Nikah Khutbah, Affidavit of Free Will, and official Nikah Nama signing take place the same day in a private chamber.",
  },
  {
    icon: FileText,
    title: "RCB, CCB & MCR Register",
    description:
      "Entered into the Rawalpindi Cantonment Board (RCB), Chaklala Cantonment Board (CCB), or MCR Union Council register for NADRA MRC.",
  },
  {
    icon: Lock,
    title: "Private & Discreet Chambers",
    description:
      "Confidential advocate and registrar chambers near Katcheri Chowk, Saddar, and Satellite Town with zero unnecessary public exposure.",
  },
];

const RAWALPINDI_COURT_FAQS = [
  {
    question: "Where does a Court Marriage take place in Rawalpindi?",
    answer:
      "A Court Marriage in Rawalpindi takes place in a licensed Nikah Registrar's office or family advocate's chamber—commonly near Katcheri Chowk, Saddar, Chaklala, or Satellite Town—rather than inside an open courtroom.",
  },
  {
    question: "What documents are required for Court Marriage in Rawalpindi?",
    answer:
      "You need original valid CNICs of the bride and groom (18+), original CNICs of two adult Muslim witnesses, passport-sized photographs where required, and a Divorce or Death Certificate if either partner was previously married.",
  },
  {
    question: "How do we obtain the NADRA Marriage Certificate in Rawalpindi?",
    answer:
      "Your signed Nikah Nama is entered into the relevant Rawalpindi Cantonment Board (RCB), Chaklala Cantonment Board (CCB), or Municipal Corporation Rawalpindi (MCR) Union Council register, enabling you to collect your computerized NADRA MRC.",
  },
  {
    question: "Can twin-city couples from Islamabad or Bahria Town register in Rawalpindi?",
    answer:
      "Yes. Couples residing in Bahria Town, DHA, or nearby Islamabad sectors can easily complete their Court Marriage in Rawalpindi chambers with valid CNICs and two adult witnesses.",
  },
  {
    question: "How long does Court Marriage registration take in Rawalpindi?",
    answer:
      "Once CNICs and witnesses are verified, the Nikah ceremony, Affidavit of Free Will, and signed Nikah Nama are typically completed within 1 to 2 hours on the same day.",
  },
  {
    question: "Is Court Marriage in Rawalpindi valid for NADRA MRC and spouse visas?",
    answer:
      "Yes. Your signed Punjab Nikah Nama is entered in the RCB, CCB, or MCR Union Council register to obtain your computerized NADRA MRC for passport updates and visas.",
  },
];

async function RawalpindiCourtProvidersSection() {
  const providers = await getCourtMarriageProvidersWithCityFallback("Rawalpindi");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="COURT_MARRIAGE"
      initialCity="Rawalpindi"
      hideCityFilter
    />
  );
}

export default function CourtMarriageRawalpindiPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Court Marriage", path: "/court-marriage" },
      { name: "Rawalpindi", path: "/court-marriage/rawalpindi" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Court Marriage & Legal Nikah Registration in Rawalpindi",
      serviceType: "Same-Day Legal Court Marriage Registration",
      areaServed: { "@type": "City", name: "Rawalpindi" },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/court-marriage/rawalpindi`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: RAWALPINDI_COURT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    buildHowToSchema({
      name: "How Court Marriage Works in Rawalpindi",
      description:
        "Same-day legal Court Marriage registration steps in Rawalpindi with RCB, CCB, or MCR Union Council filing.",
      steps: [
        {
          name: "Verify CNICs & Witnesses",
          text: "Present original 18+ CNICs for both partners and two adult Muslim witnesses.",
        },
        {
          name: "Sign Affidavit & Nikah Nama",
          text: "Complete the Affidavit of Free Will and four-part Punjab Nikah Nama in a private chamber near Katcheri Chowk or Saddar.",
        },
        {
          name: "Register with RCB, CCB, or MCR",
          text: "Record the marriage in the Rawalpindi Cantonment Board, Chaklala CB, or MCR Union Council register for NADRA MRC.",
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
            { label: "Rawalpindi" },
          ]}
          badge="Rawalpindi Court Marriage"
          title="Court Marriage in Rawalpindi"
          description="Connect with verified Nikah Registrars in Rawalpindi for fast, confidential legal marriage registration near Katcheri Chowk, Saddar, Chaklala, Satellite Town, and Bahria Town."
          imageSrc="/images/service-court.webp"
          imageAlt="Official legal marriage registration desk for Court Marriage in Rawalpindi"
          primaryCta={{ label: "View Rawalpindi Registrars", href: "#providers" }}
          secondaryCta={{ label: "Required Documents", href: "#checklist" }}
        />

        {/* AEO Quick Summary & Punjab/Cantt Court Marriage Rules */}
        <AeoSummaryTable
          headingId="rawalpindi-court-summary"
          eyebrow="Rawalpindi Court Marriage At a Glance"
          title="Court Marriage Requirements & Registration in Rawalpindi"
          directAnswer="A Court Marriage in Rawalpindi takes 1 to 2 hours in a licensed Nikah Registrar's chamber near Katcheri Chowk, Saddar, Chaklala, or Satellite Town. Both partners (18+) sign an Affidavit of Free Will and the Punjab Nikah Nama before two witnesses, followed by RCB, CCB, or MCR Union Council registration."
          rows={[
            { label: "Location", value: "Private Registrar Chamber (Katcheri Chowk, Saddar, Chaklala, Bahria Town)" },
            { label: "Completion Time", value: "1 to 2 hours (Same-day Nikah Nama)" },
            { label: "Minimum Age", value: "18+ years with valid original CNIC" },
            { label: "Witnesses Required", value: "2 adult, sane Muslim witnesses with original CNICs" },
            { label: "Registration Authority", value: "RCB, Chaklala Cantonment Board (CCB), or MCR Union Council" },
          ]}
          regulationNote={{
            lawName: "Punjab & Cantt Law",
            title: "Rawalpindi & Punjab Court Marriage Rules",
            details: [
              "Protected under Section 5 of MFLO 1961 and Punjab Marriage Restraint (Amendment) Act 2015.",
              "Cantonment jurisdictions register via RCB or CCB, while city wards register via Municipal Corporation Rawalpindi (MCR).",
              "Prior Divorce or Death Certificate is mandatory if either partner was previously married.",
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
                Private Court Marriage: Katcheri Chowk, Saddar &amp; Bahria Town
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
                Registrar Chamber Locations in Rawalpindi
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {RAWALPINDI_ZONES.map((zone) => (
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

        {/* Verified Rawalpindi Court Marriage Providers */}
        <section id="providers" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Rawalpindi Legal Registrars
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                  Verified Court Marriage Registrars in Rawalpindi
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
                <RawalpindiCourtProvidersSection />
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
                Rawalpindi Court Marriage Document Checklist
              </h2>
              <ul className="mt-5 space-y-3">
                {[
                  "Original valid CNICs of both bride and groom (18+ years).",
                  "Original CNICs of two adult, sane Muslim witnesses attending in Rawalpindi.",
                  "Four passport-sized photographs each for Affidavit & UC/Cantonment filing.",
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
                  Need a home/marquee Nikah in Rawalpindi or court marriage in
                  Islamabad or Lahore?
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/traditional-nikah/rawalpindi"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Traditional Nikah Khawan in Rawalpindi</span>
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
                    href="/court-marriage/lahore"
                    className="inline-flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Court Marriage in Lahore</span>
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
              Rawalpindi Court Marriage FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={RAWALPINDI_COURT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
