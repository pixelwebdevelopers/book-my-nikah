import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileText, Scale } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Court Marriage Fees & Affidavit (Pakistan)",
  description:
    "Understand what drives Court Marriage costs in Pakistan, same-day chamber timelines, Affidavit of Free Will requirements, and city-wise rules for Lahore, Karachi, and Islamabad.",
  path: "/resources/court-marriage-fees-and-affidavit-pakistan",
  type: "article",
  keywords: [
    "Court marriage fees in Pakistan",
    "Affidavit of Free Will court marriage Pakistan",
    "How long does court marriage take in Pakistan",
    "Court marriage cost Lahore Karachi Islamabad",
    "Legal marriage registration fees Pakistan",
  ],
});

const COST_FACTORS = [
  {
    item: "Licensed Nikah Khawan & Nikah Nama Fee",
    detail:
      "Covers preparation of the 4-part official Urdu Nikah Nama, Khutbah, and official register entry.",
  },
  {
    item: "Affidavit of Free Will (Stamp Paper & Oath)",
    detail:
      "Prepared on judicial stamp paper and attested by an Oath Commissioner confirming voluntary 18+ consent.",
  },
  {
    item: "Union Council / Cantonment MRC Filing",
    detail:
      "Government municipal fee for entering the record into NADRA CRMS and printing the computerized MRC.",
  },
  {
    item: "Optional Advocate & Translation Services",
    detail:
      "Applies if you request legal protection petitions, notarized English translation, or MoFA courier handling.",
  },
];

const COURT_FEES_FAQS = [
  {
    question: "Why do Court Marriage fees vary across cities in Pakistan?",
    answer:
      "Fees depend on whether you only need standard Nikah Nama registration and an Affidavit of Free Will, or additional services such as advocate chamber consultations, Union Council MRC follow-up, and English translation.",
  },
  {
    question: "What is an Affidavit of Free Will in Court Marriage?",
    answer:
      "It is a sworn statement on stamp paper signed by an adult bride and groom confirming that they are 18+ (or legally eligible), of sound mind, and marrying of their own free will without coercion.",
  },
  {
    question: "Can Court Marriage be completed on the same day?",
    answer:
      "Yes. With valid original CNICs and two adult Muslim witnesses physically present, the Nikah ceremony, Affidavit of Free Will, and Nikah Nama signing typically take 1 to 2 hours.",
  },
  {
    question: "Does Court Marriage include the Union Council NADRA MRC fee?",
    answer:
      "Often the Nikah Registrar fee covers the Urdu Nikah Nama and Affidavit of Free Will, while Union Council NADRA MRC filing may carry a separate nominal government fee. Always confirm upfront.",
  },
  {
    question: "Are two witnesses required to sign the Court Marriage documents?",
    answer:
      "Yes. Two adult, sane Muslim witnesses with valid original CNICs must be physically present in the registrar's chamber to witness the Nikah and sign the official register.",
  },
  {
    question: "Is a Court Marriage certificate valid for passport and NADRA CNIC updates?",
    answer:
      "Yes. Once your Court Marriage Nikah Nama is entered in the Union Council register and you receive the computerized NADRA MRC, you can update marital status at any NADRA center.",
  },
];

export default function CourtMarriageFeesGuidePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "Court Marriage Fees & Affidavit Guide",
        path: "/resources/court-marriage-fees-and-affidavit-pakistan",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Court Marriage Fees, Timeline & Free-Will Affidavit Guide in Pakistan",
      description:
        "Breakdown of Court Marriage cost components, same-day execution timelines, and Affidavit of Free Will in Pakistan.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/court-marriage-fees-and-affidavit-pakistan`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: COURT_FEES_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <JsonLd data={schemas} />
      <SiteHeader />

      <main className="flex-1">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Court Marriage Fees & Affidavit" },
          ]}
          badge="Transparent Legal Guide"
          title="Court Marriage Costs, Timeline & Free-Will Affidavit"
          description="Understand every component of a legal Court Marriage in Pakistan—from same-day Nikah Registrar fees and stamp-paper affidavits to Union Council NADRA MRC registration."
          imageSrc="/images/resources/court-fees-guide.webp"
          imageAlt="Pakistani legal marriage registration desk with Nikah register and pen"
          primaryCta={{ label: "Cost Breakdown", href: "#cost-breakdown" }}
          secondaryCta={{
            label: "Find Court Marriage Registrars",
            href: "/court-marriage",
          }}
        />

        <AeoSummaryTable
          headingId="court-fees-summary"
          eyebrow="Quick Overview"
          title="Court Marriage Timeline & Cost Structure in Pakistan"
          directAnswer="A standard Court Marriage in Pakistan takes 1 to 2 hours in a licensed Nikah Registrar's or family advocate's office. Total cost depends on the Nikah Nama registration fee, Affidavit of Free Will stamp paper, and Union Council NADRA MRC processing, with no hidden courtroom charges."
          rows={[
            { label: "Execution Time", value: "1 to 2 hours (Same-day Nikah Nama & Affidavit)" },
            { label: "Witnesses Needed", value: "2 adult Muslim witnesses with original CNICs" },
            { label: "Minimum Age", value: "18+ years (strictly 18+ for both in Sindh/Karachi)" },
            { label: "Core Documents", value: "Urdu Nikah Nama + Affidavit of Free Will + UC MRC" },
          ]}
          regulationNote={{
            lawName: "Transparency Tip",
            title: "Confirm Inclusions Upfront",
            details: [
              "Always confirm directly with your chosen Nikah Registrar whether their quoted fee includes the Affidavit of Free Will and Union Council filing.",
              "Check BookMyNikah city pages for verified registrars in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
            ],
          }}
        />

        {/* Cost Components */}
        <section id="cost-breakdown" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              What Makes Up Court Marriage Costs?
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {COST_FACTORS.map((cf) => (
                <div
                  key={cf.item}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-5 w-5 text-brand-primary" />
                    <h3 className="font-serif text-lg font-bold text-brand-ink">
                      {cf.item}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                    {cf.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* City Court Marriage Links */}
        <section className="border-y border-brand-border bg-brand-surface py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Explore Court Marriage by City
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                "Lahore",
                "Karachi",
                "Islamabad",
                "Rawalpindi",
                "Faisalabad",
                "Multan",
              ].map((city) => (
                <Link
                  key={city}
                  href={`/court-marriage/${city.toLowerCase()}`}
                  className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                >
                  <span>{city}</span>
                  <ArrowRight className="h-4 w-4 text-brand-primary" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Court Marriage Fees &amp; Affidavit FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={COURT_FEES_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
