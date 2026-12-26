import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, Scale } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  buildBreadcrumbSchema,
  buildHowToSchema,
  constructMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Second Marriage Permission (MFLO Section 6)",
  description:
    "Complete legal guide to Section 6 of the Muslim Family Laws Ordinance (MFLO) 1961 in Pakistan: Arbitration Council permission, existing wife's consent, penalties, and Nikah Nama Column 21.",
  path: "/resources/second-marriage-permission-pakistan-mflo",
  type: "article",
  keywords: [
    "Second marriage permission Pakistan Section 6 MFLO",
    "Arbitration Council second marriage Pakistan",
    "Nikah Nama Column 21 second marriage",
    "Polygamy law in Pakistan MFLO 1961",
  ],
});

const SECTION_6_STEPS = [
  {
    step: "01",
    name: "Submit Written Application to Union Council",
    text: "The husband applies in writing to the Chairman of the local Union Council (where the existing wife resides), stating reasons for the proposed marriage and whether the existing wife has consented.",
  },
  {
    step: "02",
    name: "Formation of Arbitration Council",
    text: "The Union Council Chairman constitutes an Arbitration Council consisting of the Chairman and one representative nominated by each party (husband and existing wife).",
  },
  {
    step: "03",
    name: "Review of Consent & Justness",
    text: "The Arbitration Council evaluates whether the proposed second marriage is necessary and just, considering the existing wife's statement, financial capacity, and family welfare.",
  },
  {
    step: "04",
    name: "Written Permission & Nikah Nama Column 21",
    text: "If granted, the written Arbitration Council permission is attached and recorded in Column 21 of the Urdu Nikah Nama before the Nikah Registrar conducts the ceremony.",
  },
];

const SECOND_MARRIAGE_FAQS = [
  {
    question: "Is a second marriage without Arbitration Council permission still valid in Islam?",
    answer:
      "Under Pakistani family law, a second Nikah contracted without Section 6 Arbitration Council permission is not automatically void under Islamic Shariah, BUT it is a punishable offense under Section 6(5) of MFLO 1961 (carrying imprisonment, fine, and immediate payment of the existing wife's entire Haq Mehr).",
  },
  {
    question: "What does Column 21 of the Pakistani Nikah Nama record?",
    answer:
      "Column 21 asks whether the groom already has a living wife and, if so, requires the number and date of the written Arbitration Council permission order under Section 6 of MFLO 1961.",
  },
  {
    question: "Does a divorced or widowed man need Section 6 permission?",
    answer:
      "No. Section 6 applies only when a man has an existing, undivorced wife. A divorced or widowed man only attaches his official Union Council Divorce Certificate or Death Certificate.",
  },
  {
    question: "Can a Union Council refuse permission for a second marriage?",
    answer:
      "Yes. Under Section 6(3) of MFLO 1961, the Arbitration Council only grants permission if it is satisfied that the proposed marriage is necessary and just, considering the existing wife's stance and circumstances.",
  },
  {
    question: "Does the existing wife have the right to appeal or seek dissolution?",
    answer:
      "Yes. An existing wife can contest the application before the Arbitration Council, file a revision if aggrieved, or seek dissolution of marriage under the Dissolution of Muslim Marriages Act 1939 if her rights are violated.",
  },
  {
    question: "Does Section 6 apply to overseas Pakistanis marrying in Pakistan?",
    answer:
      "Yes. Any Pakistani citizen governed by MFLO 1961 who has a living wife must obtain Arbitration Council permission before contracting a second marriage in Pakistan.",
  },
];

export default function SecondMarriageMfloPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "Second Marriage Permission (MFLO Section 6)",
        path: "/resources/second-marriage-permission-pakistan-mflo",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Second Marriage Permission Under Section 6 of MFLO 1961 in Pakistan",
      description:
        "Legal explanation of Section 6 of MFLO 1961, Arbitration Council procedure, Column 21 of the Nikah Nama, and statutory penalties.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/second-marriage-permission-pakistan-mflo`,
    },
    buildHowToSchema({
      name: "How to Apply for Second Marriage Permission Under Section 6 MFLO 1961",
      description:
        "Four legal steps to obtain Arbitration Council permission in Pakistan.",
      steps: SECTION_6_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SECOND_MARRIAGE_FAQS.map((f) => ({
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
            { label: "Second Marriage (MFLO Section 6)" },
          ]}
          badge="MFLO 1961 · Section 6"
          title="Second Marriage Permission Under Section 6 of MFLO 1961"
          description="Understand Pakistan's legal requirements for contracting a second marriage during an existing marriage—Arbitration Council approval, Nikah Nama Column 21, and statutory consequences."
          imageSrc="/images/service-court.webp"
          imageAlt="Pakistani legal statute and marriage register representing MFLO Section 6"
          primaryCta={{ label: "Arbitration Process", href: "#section6-steps" }}
          secondaryCta={{
            label: "Nikah Nama Columns Guide",
            href: "/resources/nikah-nama-columns-13-to-19-guide",
          }}
        />

        <AeoSummaryTable
          headingId="section6-summary"
          eyebrow="Quick Legal Reference"
          title="What Does Section 6 of MFLO 1961 Require?"
          directAnswer="Under Section 6 of Pakistan's Muslim Family Laws Ordinance (MFLO) 1961, a married man cannot contract another marriage during the subsistence of an existing marriage without prior written permission from the Union Council's Arbitration Council—recorded in Column 21 of the Urdu Nikah Nama."
          rows={[
            { label: "Governing Law", value: "Section 6, Muslim Family Laws Ordinance (MFLO) 1961" },
            { label: "Approving Body", value: "Arbitration Council (Local Union Council Chairman)" },
            { label: "Nikah Nama Entry", value: "Columns 20 & 21 (Prior marriage & permission number)" },
            { label: "Who Is Exempt", value: "Divorced or widowed men (with Divorce/Death Certificate)" },
          ]}
          regulationNote={{
            lawName: "Section 6(5) Penalties",
            title: "Consequences of Bypassing Permission",
            details: [
              "Immediate liability to pay the entire amount of the existing wife's dower (Haq Mehr), whether prompt or deferred.",
              "Criminal complaint punishable with simple imprisonment and/or statutory fine (enhanced in Punjab amendments).",
            ],
          }}
        />

        <section id="section6-steps" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              4-Step Arbitration Council Permission Process
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SECTION_6_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-ink-on-dark">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-brand-border bg-brand-surface py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Link
                href="/court-marriage"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Court Marriage Services</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
              <Link
                href="/resources/nikah-nama-columns-13-to-19-guide"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Nikah Nama Columns 13–19 Guide</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
              <Link
                href="/resources/haq-mehr-types-and-legal-rights-pakistan"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Haq Mehr &amp; Legal Rights</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-brand-ink-secondary">
              <span className="font-semibold text-brand-ink">City registrars:</span>
              {["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan"].map(
                (city) => (
                  <Link
                    key={city}
                    href={`/court-marriage/${city.toLowerCase()}`}
                    className="rounded-full border border-brand-border bg-brand-bg px-3 py-1 font-medium text-brand-primary hover:border-brand-accent"
                  >
                    Court Marriage in {city}
                  </Link>
                )
              )}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Section 6 MFLO FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={SECOND_MARRIAGE_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
