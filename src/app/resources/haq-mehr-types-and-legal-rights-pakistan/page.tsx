import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Scale, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Haq Mehr in Islam & Pakistani Law",
  description:
    "Understand Haq Mehr (Islamic dower) in Pakistan: Mu'ajjal (prompt) vs. Ghair-Mu'ajjal (deferred), gold or property in lieu, how to record it in Nikah Nama Columns 13–16, and legal enforceability.",
  path: "/resources/haq-mehr-types-and-legal-rights-pakistan",
  type: "article",
  keywords: [
    "Haq Mehr in Islam and Pakistani law",
    "Muajjal vs Ghair Muajjal Haq Mehr",
    "Minimum Haq Mehr in Pakistan",
    "Nikah Nama Column 13 Haq Mehr",
    "How to claim Haq Mehr in Pakistan",
  ],
});

const MEHR_COMPARISON = [
  {
    aspect: "When Payable",
    prompt: "Payable immediately on demand (at or after the Nikah ceremony).",
    deferred: "Payable upon divorce, husband's death, or an agreed future date.",
  },
  {
    aspect: "Nikah Nama Column",
    prompt: "Recorded in Column 14 (Prompt) and Column 15 (if paid at Nikah).",
    deferred: "Recorded in Column 14 as Ghair-Mu'ajjal (Deferred).",
  },
  {
    aspect: "Legal Enforceability",
    prompt: "Wife can legally demand it at any time during the marriage.",
    deferred: "Legally recoverable as a debt from the husband or his estate.",
  },
  {
    aspect: "In Case of Khula",
    prompt: "Court may review whether prompt Mehr was received when deciding Khula.",
    deferred: "Often waived or adjusted in Khula unless divorce is initiated by the husband.",
  },
];

const MEHR_FAQS = [
  {
    question: "Is there a fixed minimum or maximum Haq Mehr in Pakistan?",
    answer:
      "Under Islamic Shariah and Pakistani law, there is no fixed statutory maximum. Haq Mehr must be mutually agreed upon before the Nikah—whether cash, gold, silver, or property—and clearly written in Columns 13–16 of the Nikah Nama.",
  },
  {
    question: "Can gold jewelry or property be written as Haq Mehr?",
    answer:
      "Yes. Gold (with exact weight in tolas/grams) or immovable property (recorded in Column 16 with clear legal description) can be specified as Haq Mehr.",
  },
  {
    question: "Is Haq Mehr still valid if it was not paid on the wedding day?",
    answer:
      "Yes. Unpaid Haq Mehr—whether prompt or deferred—remains a binding legal and religious obligation on the husband until fulfilled or voluntarily forgiven by the wife.",
  },
  {
    question: "What happens if Haq Mehr is written without specifying Prompt or Deferred?",
    answer:
      "Under Section 10 of the Muslim Family Laws Ordinance 1961, if the Nikah Nama does not specify whether Haq Mehr is prompt (Mu'ajjal) or deferred (Ghair-Mu'ajjal), the entire amount is presumed payable on demand.",
  },
  {
    question: "What is the difference between Jahez (dowry) and Haq Mehr?",
    answer:
      "Haq Mehr is a mandatory dower given by the groom to the bride as her exclusive property under Islamic law, whereas Jahez refers to gifts given by the bride's family—they are legally separate.",
  },
  {
    question: "Can a wife forgive or waive her Haq Mehr after Nikah?",
    answer:
      "Yes, an adult wife may voluntarily waive or reduce her Haq Mehr out of her own free will after marriage, though she cannot be coerced into doing so.",
  },
];

export default function HaqMehrGuidePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "Haq Mehr Guide",
        path: "/resources/haq-mehr-types-and-legal-rights-pakistan",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Haq Mehr in Islam & Pakistani Law — Types, Nikah Nama Entry & Legal Rights",
      description:
        "Detailed explanation of Mu'ajjal (prompt) and Ghair-Mu'ajjal (deferred) Haq Mehr in Pakistan under Islamic Shariah and MFLO 1961.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/haq-mehr-types-and-legal-rights-pakistan`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MEHR_FAQS.map((f) => ({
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
            { label: "Haq Mehr Guide" },
          ]}
          badge="Islamic & Legal Rights"
          title="Haq Mehr in Islam & Pakistani Law"
          description="Everything couples and families should know about Prompt (Mu'ajjal) vs. Deferred (Ghair-Mu'ajjal) Haq Mehr, recording gold or property in Columns 13–16, and legal enforceability."
          imageSrc="/images/resources/haq-mehr-guide.webp"
          imageAlt="Traditional Pakistani gold bangles, white jasmine, and Nikah register"
          primaryCta={{ label: "Compare Mehr Types", href: "#comparison" }}
          secondaryCta={{
            label: "Nikah Nama Columns 13–19",
            href: "/resources/nikah-nama-columns-13-to-19-guide",
          }}
        />

        <AeoSummaryTable
          headingId="mehr-summary"
          eyebrow="Quick Definition"
          title="What Is Haq Mehr Under Pakistani Law?"
          directAnswer="Haq Mehr (dower) is a mandatory gift—in cash, gold, or property—promised by the groom exclusively to the bride as a condition of a valid Islamic Nikah. Under MFLO 1961, it is recorded in Columns 13 to 16 of the Pakistani Nikah Nama as Mu'ajjal (prompt) or Ghair-Mu'ajjal (deferred) and is legally enforceable."
          rows={[
            { label: "Recipient", value: "Exclusively the Bride (her personal property)" },
            { label: "Two Main Forms", value: "Mu'ajjal (Prompt) & Ghair-Mu'ajjal (Deferred)" },
            { label: "Nikah Nama Columns", value: "Columns 13, 14, 15, and 16" },
            { label: "Acceptable Assets", value: "PKR Cash, Gold (tolas/grams), or Property" },
          ]}
          regulationNote={{
            lawName: "MFLO 1961 Section 10",
            title: "What If Prompt vs. Deferred Is Left Unspecified?",
            details: [
              "Under Section 10 of the Muslim Family Laws Ordinance 1961, if the Nikah Nama does not specify whether Haq Mehr is prompt or deferred, the entire amount is presumed payable on demand (Mu'ajjal).",
              "Always state the exact split in Column 14 to prevent disputes.",
            ],
          }}
        />

        {/* Prompt vs Deferred Comparison Table */}
        <section id="comparison" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Mu&apos;ajjal (Prompt) vs. Ghair-Mu&apos;ajjal (Deferred) Haq Mehr
            </h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead className="bg-brand-surface-warm">
                  <tr>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      Aspect
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-primary">
                      Mu&apos;ajjal (Prompt)
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                      Ghair-Mu&apos;ajjal (Deferred)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {MEHR_COMPARISON.map((row) => (
                    <tr key={row.aspect}>
                      <td className="px-5 py-4 font-semibold text-brand-ink">
                        {row.aspect}
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {row.prompt}
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {row.deferred}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Best Practices */}
        <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            <div className="rounded-2xl border border-brand-border bg-brand-bg p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-brand-primary" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  How to Record Haq Mehr Clearly
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-brand-ink-secondary">
                {[
                  "Agree on the exact cash or gold value between both families before the Nikah day.",
                  "Write the amount in both numbers and words in Column 13.",
                  "Distinguish any jewelry given as bridal gift vs. jewelry given specifically as Haq Mehr.",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Scale className="h-5 w-5 text-brand-accent-ink" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Related Guides &amp; Services
                </h2>
              </div>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/resources/nikah-nama-columns-13-to-19-guide"
                  className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                >
                  <span>Nikah Nama Columns 13–19 Guide</span>
                  <ArrowRight className="h-4 w-4 text-brand-primary" />
                </Link>
                <Link
                  href="/traditional-nikah"
                  className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                >
                  <span>Book a Traditional Nikah Khawan</span>
                  <ArrowRight className="h-4 w-4 text-brand-primary" />
                </Link>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {["Lahore", "Karachi", "Islamabad"].map((city) => (
                    <Link
                      key={city}
                      href={`/traditional-nikah/${city.toLowerCase()}`}
                      className="rounded-full border border-brand-border bg-brand-surface px-3 py-1 font-medium text-brand-primary hover:border-brand-accent"
                    >
                      {city}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Haq Mehr FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MEHR_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
