import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Nikah Nama Columns 13–19 Explained (Pakistan)",
  description:
    "Understand every column of the Pakistani Urdu Nikah Nama under MFLO 1961, with a detailed breakdown of Columns 13–19 (Haq Mehr, Haq-e-Tafweez-e-Talaq, special conditions) and 4-copy distribution.",
  path: "/resources/nikah-nama-columns-13-to-19-guide",
  type: "article",
  keywords: [
    "Nikah Nama columns 13 to 19",
    "Pakistani Nikah Nama explained",
    "Column 18 Nikah Nama delegated divorce",
    "Nikah Nama 25 columns guide",
    "MFLO 1961 Nikah Nama Pakistan",
  ],
});

const COLUMNS_13_TO_19 = [
  {
    col: "Column 13",
    title: "Total Amount of Haq Mehr (Dower)",
    summary:
      "Records the total agreed dower (cash, gold, or property) promised by the groom to the bride.",
    guidance:
      "Write the exact figure in both words and numbers clearly. Avoid vague phrases like 'as per family custom' because courts and embassies require a quantifiable value.",
  },
  {
    col: "Column 14",
    title: "Mu'ajjal (Prompt) vs. Ghair-Mu'ajjal (Deferred)",
    summary:
      "Specifies how much of the Haq Mehr is payable immediately on demand (Mu'ajjal) and how much is deferred (Ghair-Mu'ajjal).",
    guidance:
      "Clearly split the total from Column 13—for example, 'PKR 100,000 Prompt, PKR 400,000 Deferred'—so there is zero ambiguity later.",
  },
  {
    col: "Column 15",
    title: "Portion Paid at the Time of Nikah",
    summary:
      "Documents whether any part of the prompt Haq Mehr was already handed over during the ceremony.",
    guidance:
      "If gold or cash is given on the Nikah day, mention the exact amount or weight paid; if not paid yet, write 'Nil / Unpaid'.",
  },
  {
    col: "Column 16",
    title: "Property Given in Lieu of Haq Mehr",
    summary:
      "Records immovable property, plots, or shares transferred to the bride instead of cash/gold dower.",
    guidance:
      "Include full legal property details and valuation if applicable; otherwise, mark 'None / Not Applicable'.",
  },
  {
    col: "Column 17",
    title: "Special Conditions Agreed by Bride & Groom",
    summary:
      "Allows couples to record lawful, mutually agreed marriage terms (monthly allowance, education/career continuation, residence).",
    guidance:
      "Any lawful condition entered here is legally binding under Pakistani family law. Never leave this blank without reviewing it with both families.",
  },
  {
    col: "Column 18",
    title: "Haq-e-Tafweez-e-Talaq (Delegated Right of Divorce)",
    summary:
      "States whether the husband has delegated the right of divorce to the wife, and under what conditions (if any).",
    guidance:
      "By law, this column must be answered honestly ('Yes' with conditions or 'No') after explaining it to both parties—never crossed out silently without consent.",
  },
  {
    col: "Column 19",
    title: "Curtailment of Husband's Divorce Right",
    summary:
      "Records whether any restriction or financial/maintenance condition applies to the husband's right of divorce.",
    guidance:
      "Ensure the entry matches what both families discussed beforehand and is free of overwriting or ink corrections.",
  },
];

const ALL_25_GROUPS = [
  {
    range: "Columns 1 – 6",
    group: "Jurisdiction, Bride, Groom & Ages",
    covers:
      "Ward/Union Council, full names, parentage, CNIC/NICOP numbers, residential addresses, and verified ages (18+).",
  },
  {
    range: "Columns 7 – 11",
    group: "Vakils & Witnesses",
    covers:
      "Names and CNICs of the bride's Vakil (if appointed), witnesses to the Vakil, and the two adult Muslim witnesses to the Nikah.",
  },
  {
    range: "Column 12",
    group: "Date & Place of Nikah",
    covers:
      "Exact Gregorian/Hijri ceremony date and venue address (home, masjid, marquee, or registrar chamber).",
  },
  {
    range: "Columns 13 – 19",
    group: "Haq Mehr, Conditions & Delegated Rights",
    covers:
      "Total dower, prompt/deferred split, property in lieu, special conditions, delegated divorce right (Col 18), and restrictions.",
  },
  {
    range: "Columns 20 – 25",
    group: "Prior Marriage, Signatures & Official Seal",
    covers:
      "Prior marital status (bachelor/widowed/divorced), Arbitration Council permission if applicable, couple/witness signatures, and Registrar's stamp.",
  },
];

const COPY_DISTRIBUTION = [
  {
    copy: "Copy 1 (Original)",
    recipient: "Nikah Registrar's Bound Register",
    purpose: "Permanent official archive retained by the licensed Nikah Khawan.",
  },
  {
    copy: "Copy 2",
    recipient: "Bride (Dulhan)",
    purpose: "Proof of marriage, Haq Mehr terms, and Column 17–19 rights.",
  },
  {
    copy: "Copy 3",
    recipient: "Groom (Dulha)",
    purpose: "Personal legal record for family, banking, and passport updates.",
  },
  {
    copy: "Copy 4",
    recipient: "Union Council / Cantonment Board",
    purpose: "Required to enter the marriage into NADRA for issuing the MRC.",
  },
];

const NIKAH_NAMA_FAQS = [
  {
    question: "Can Column 18 of the Nikah Nama be crossed out automatically?",
    answer:
      "No. Under Pakistani law (including Punjab Nikah Nama Rules amendments), a Nikah Khawan cannot strike out Columns 13–19 on their own. Both the bride and groom must understand each column and agree on the entry before signing.",
  },
  {
    question: "Are conditions written in Column 17 legally enforceable in Pakistan?",
    answer:
      "Yes. Lawful, mutually agreed stipulations in Column 17—such as monthly pocket money, right to continue education/employment, or separate residence—are legally enforceable in Pakistani Family Courts.",
  },
  {
    question: "What happens if there is a spelling mistake on the Nikah Nama?",
    answer:
      "Spelling errors or mismatched CNIC digits on the Urdu Nikah Nama cause delays during NADRA MRC issuance and embassy visa checks. Always pre-verify CNIC copies with your Nikah Khawan before the ceremony.",
  },
  {
    question: "Is the Urdu Nikah Nama alone enough for a foreign spouse visa?",
    answer:
      "Usually no. Most embassies require the computerized bilingual NADRA Marriage Registration Certificate (MRC), an attested English translation of the Urdu Nikah Nama, and MoFA attestation.",
  },
  {
    question: "What does Column 17 of the Pakistani Nikah Nama allow?",
    answer:
      "Column 17 allows the bride and groom to write lawful, mutually agreed stipulations—such as monthly allowance, continuing education or work, or separate accommodation—which become legally binding once signed.",
  },
  {
    question: "Who keeps the 4 copies of the Urdu Nikah Nama after signing?",
    answer:
      "Copy 1 stays in the Nikah Registrar's bound book, Copy 2 goes to the bride, Copy 3 goes to the groom, and Copy 4 is deposited with the Union Council or Cantonment Board for NADRA MRC issuance.",
  },
];

export default function NikahNamaGuidePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "Nikah Nama Columns 13–19 Guide",
        path: "/resources/nikah-nama-columns-13-to-19-guide",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Nikah Nama Columns 13 to 19 Explained — Complete 25-Column Guide",
      description:
        "Complete legal and practical breakdown of the Pakistani Nikah Nama under MFLO 1961, focusing on Columns 13–19, Haq Mehr, and 4-copy registration.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/nikah-nama-columns-13-to-19-guide`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: NIKAH_NAMA_FAQS.map((f) => ({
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
            { label: "Nikah Nama Columns 13–19" },
          ]}
          badge="MFLO 1961 Legal Guide"
          title="Nikah Nama Columns 13 to 19 Explained"
          description="A complete, plain-English breakdown of Pakistan's 25-column Urdu Nikah Nama—how to fill Haq Mehr, special conditions, and delegated divorce rights accurately before signing."
          imageSrc="/images/resources/nikah-nama-guide.webp"
          imageAlt="Pakistani Nikah Nama leather register, fountain pen, and gold rings"
          primaryCta={{ label: "Columns 13–19 Breakdown", href: "#cols-13-19" }}
          secondaryCta={{ label: "Find a Nikah Khawan", href: "/nikah-khawans" }}
        />

        {/* AEO Quick Summary */}
        <AeoSummaryTable
          headingId="nikah-nama-summary"
          eyebrow="Quick Legal Reference"
          title="What Is the Pakistani Nikah Nama?"
          directAnswer="The Pakistani Nikah Nama (Form II under Section 5 of the Muslim Family Laws Ordinance 1961) is a legally binding 25-column marriage contract prepared in quadruplicate (4 copies). Columns 13 to 19 govern Haq Mehr, special conditions, and delegated divorce rights, and must be filled accurately before obtaining a NADRA MRC."
          rows={[
            { label: "Governing Law", value: "Muslim Family Laws Ordinance (MFLO) 1961, Section 5" },
            { label: "Total Columns", value: "25 numbered columns (Form II)" },
            { label: "Most Critical Section", value: "Columns 13–19 (Mehr, Conditions & Delegated Rights)" },
            { label: "Copies Issued", value: "4 Copies (Registrar, Bride, Groom, Union Council)" },
            { label: "Next Official Step", value: "Union Council / Cantonment entry for NADRA MRC" },
          ]}
          regulationNote={{
            lawName: "Punjab & Federal Protection",
            title: "Mandatory Pre-Signing Rule",
            details: [
              "Under Punjab's 2015 amendments to MFLO 1961, a Nikah Registrar faces penalties for failing to fill all columns or striking out Columns 13–19 without consent.",
              "Every number, CNIC digit, and Haq Mehr figure should be reviewed by both families 24–48 hours before the Nikah.",
            ],
          }}
        />

        {/* Deep Dive: Columns 13 to 19 */}
        <section id="cols-13-19" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Column-by-Column Breakdown
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Understanding Columns 13 to 19 in Detail
              </h2>
              <p className="mt-2 text-sm text-brand-ink-secondary sm:text-base">
                These seven columns protect the financial and legal rights of
                both spouses. Never leave them blank or crossed out without
                mutual discussion.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {COLUMNS_13_TO_19.map((item) => (
                <article
                  key={item.col}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs"
                >
                  <span className="inline-flex rounded-full bg-brand-accent-soft px-3 py-1 text-xs font-bold text-brand-accent-ink">
                    {item.col}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-bold text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-ink-secondary">
                    {item.summary}
                  </p>
                  <div className="mt-4 rounded-xl border border-brand-border bg-brand-surface-warm p-3.5 text-xs leading-relaxed text-brand-ink">
                    <strong className="text-brand-primary">Best Practice: </strong>
                    {item.guidance}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* All 25 Columns Overview Table */}
        <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Full Document Map
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Overview of All 25 Nikah Nama Columns
              </h2>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-border bg-brand-bg shadow-xs">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-brand-surface-warm">
                  <tr>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      Columns
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      Section
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-brand-ink">
                      What Is Recorded
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {ALL_25_GROUPS.map((g) => (
                    <tr key={g.range}>
                      <td className="px-5 py-4 font-semibold text-brand-primary">
                        {g.range}
                      </td>
                      <td className="px-5 py-4 font-semibold text-brand-ink">
                        {g.group}
                      </td>
                      <td className="px-5 py-4 text-brand-ink-secondary">
                        {g.covers}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Do's and Don'ts + 4-Copy Distribution */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 text-brand-accent-ink" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Common Mistakes to Avoid
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-brand-ink-secondary">
                {[
                  "Never sign a blank Nikah Nama or let someone fill Columns 13–19 after the ceremony.",
                  "Avoid overwriting or white-out fluid—errors can cause MoFA or embassy rejection.",
                  "Ensure names and father names match CNICs and passports character-for-character.",
                  "Verify that the Nikah Khawan is licensed for the specific Union Council / Cantonment ward.",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-brand-primary" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Where the 4 Nikah Nama Copies Go
                </h2>
              </div>
              <div className="mt-5 space-y-3">
                {COPY_DISTRIBUTION.map((c) => (
                  <div
                    key={c.copy}
                    className="rounded-xl border border-brand-border bg-brand-surface p-3.5"
                  >
                    <p className="text-sm font-bold text-brand-ink">
                      {c.copy} —{" "}
                      <span className="text-brand-primary">{c.recipient}</span>
                    </p>
                    <p className="mt-1 text-xs text-brand-ink-secondary">
                      {c.purpose}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Guides */}
        <section className="border-t border-brand-border bg-brand-surface py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Next Steps &amp; Related Guides
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Link
                href="/resources/nadra-mrc-registration-process"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>NADRA MRC Registration Guide</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
              <Link
                href="/resources/haq-mehr-types-and-legal-rights-pakistan"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Haq Mehr Types &amp; Legal Rights</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
              <Link
                href="/resources/mofa-attestation-nikah-nama-nadra-mrc"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>MoFA &amp; Embassy Attestation</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-brand-ink-secondary">
              <span className="font-semibold text-brand-ink">Book by city:</span>
              {["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan"].map(
                (city) => (
                  <Link
                    key={city}
                    href={`/traditional-nikah/${city.toLowerCase()}`}
                    className="rounded-full border border-brand-border bg-brand-bg px-3 py-1 font-medium text-brand-primary hover:border-brand-accent"
                  >
                    Nikah Khawan in {city}
                  </Link>
                )
              )}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Nikah Nama FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={NIKAH_NAMA_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
