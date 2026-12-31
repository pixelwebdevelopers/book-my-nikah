import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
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
  title: "Documents Required for Nikah in Karachi (2027 Legal & TMC Checklist)",
  description:
    "Complete 2027 checklist of documents required for Nikah in Karachi under Sindh law: 18+ CNICs, witnesses, Talaq Nama, Section 6 permission, and TMC/CBC filing for NADRA MRC.",
  path: "/resources/documents-required-for-nikah-in-karachi",
  type: "article",
  keywords: [
    "Documents required for Nikah in Karachi",
    "Karachi Nikah Nama documents checklist 2027",
    "Sindh 18+ Nikah age requirement",
    "TMC Union Council Nikah documents Karachi",
    "Nikah Khawan Karachi document checklist",
  ],
});

const DOC_STEPS = [
  {
    step: "01",
    name: "Verify 18+ Age & Original CNICs (Bride & Groom)",
    text: "Under the Sindh Child Marriage Restraint Act 2013, both bride and groom must be at least 18 years old with valid original CNICs, NICOPs, or passports.",
  },
  {
    step: "02",
    name: "Prepare Two Adult Muslim Witnesses",
    text: "Two sane, adult Muslim witnesses must attend the ceremony with original CNICs and readable copies to sign the bound Form II Nikah register.",
  },
  {
    step: "03",
    name: "Attach Prior Marital Status Documents (If Applicable)",
    text: "If previously married, bring the Union Council Divorce Effectiveness Certificate (Talaq Nama) or NADRA Death Certificate; second-marriage grooms need Arbitration Council permission.",
  },
  {
    step: "04",
    name: "Confirm Haq Mehr & Special Clauses (Columns 13–19)",
    text: "Agree on Mu'ajjal (prompt) vs. Ghair-Mu'ajjal (deferred) Haq Mehr and any delegated divorce or maintenance conditions before the Nikah Khawan fills Form II.",
  },
];

const CHECKLIST_ROWS = [
  {
    label: "Groom & Bride ID",
    value: "Original valid CNIC / NICOP / Passport (18+ strictly mandatory in Sindh)",
  },
  {
    label: "Witnesses (Gawah)",
    value: "2 adult Muslim witnesses with original CNICs & clear photocopies",
  },
  {
    label: "Bride's Wali / Wakeel",
    value: "Father/Wali CNIC copy (plus attested Wakalat Nama if Online/Proxy Nikah)",
  },
  {
    label: "Divorced / Widowed Spouse",
    value: "Official Union Council Talaq Effectiveness Certificate, Khula Decree, or Death Certificate",
  },
  {
    label: "Second Marriage (Groom)",
    value: "Written Arbitration Council permission under Section 6 of MFLO 1961",
  },
  {
    label: "Foreign National Spouse",
    value: "Valid passport, Pakistani visa, and Embassy No-Objection / Single Status Certificate",
  },
];

const JURISDICTION_ROWS = [
  {
    authority: "Clifton Cantonment Board (CBC)",
    areas: "DHA Phases 1–8, Clifton Blocks 1–9, Gizri, Delhi Colony",
    notes: "Strict CBC ward stamp & copy of utility bill/residence proof often requested for MRC.",
  },
  {
    authority: "Karachi Cantonment & Faisal/Malir Cantt",
    areas: "Saddar Cantt, Shahrah-e-Faisal Cantt, Malir Cantt, Askari 1–5",
    notes: "Must be registered by a Cantonment-licensed Nikah Registrar for local CRMS entry.",
  },
  {
    authority: "Town Municipal Corporations (TMCs)",
    areas: "Gulshan-e-Iqbal, Gulistan-e-Jauhar, PECHS, Bahadurabad, North Nazimabad, Korangi, Lyari",
    notes: "Filed at the specific TMC Union Council matching the ceremony address.",
  },
];

const EDGE_CASES = [
  {
    title: "What if a spouse's CNIC is expired or lost?",
    detail:
      "Bring the original NADRA renewal/lost token receipt along with a valid passport or old CNIC copy so the Nikah Registrar can verify 18+ age and identity without blocking Form II.",
  },
  {
    title: "What if the bride is a revert / foreign national?",
    detail:
      "Along with passport and valid Pakistani visa, carry a Single Status / No-Impediment Certificate from her home embassy and a Shahadah certificate if applicable.",
  },
  {
    title: "What if one spouse is overseas during a Karachi Nikah?",
    detail:
      "The overseas partner must issue a Wakalat Nama (Special Power of Attorney) naming a Wakeel in Karachi, plus share clear passport/NICOP scans for Form II.",
  },
  {
    title: "What if a divorced woman is still in her 90-day Iddat?",
    detail:
      "Under both Shariah and Pakistani law, a new Nikah cannot be solemnized until the full Iddat period is completed and the Union Council Divorce Effectiveness Certificate is issued.",
  },
];

const KARACHI_DOC_FAQS = [
  {
    question: "Can a Nikah take place in Karachi if one partner is under 18 or lacks a CNIC?",
    answer:
      "No. Under the Sindh Child Marriage Restraint Act 2013, both bride and groom must be at least 18 years old. A licensed Karachi Nikah Khawan must verify age using a valid CNIC, NICOP, or passport before solemnizing and registering the Nikah.",
  },
  {
    question: "Are photocopies of CNICs enough on the day of Nikah in Karachi?",
    answer:
      "Photocopies are needed for the Nikah Khawan's file and Town Municipal Corporation (TMC) submission, but the Nikah Registrar must inspect original CNICs at the ceremony to confirm identities.",
  },
  {
    question: "What documents are needed in Karachi if the bride or groom was previously married?",
    answer:
      "You must provide the official Union Council Divorce Effectiveness Certificate (issued after the 90-day Arbitration Council period), a verified judicial Khula decree, or a NADRA Death Certificate.",
  },
  {
    question: "Which authority registers the Nikah Nama after a Karachi ceremony?",
    answer:
      "Depending on the ceremony address, the licensed Nikah Khawan submits Copy 4 to the relevant Town Municipal Corporation (TMC) Union Council or the Clifton/Karachi/Malir Cantonment Board for NADRA MRC issuance.",
  },
  {
    question: "Do witnesses in Karachi have to be blood relatives?",
    answer:
      "No. Witnesses can be any two sane, adult Muslim individuals (friends, colleagues, or relatives) who hold valid CNICs and are physically present at the Nikah assembly.",
  },
  {
    question: "How do I avoid spelling errors on my Karachi NADRA Marriage Certificate?",
    answer:
      "Share clear photos of all CNICs and passports with your Nikah Khawan 24 hours ahead so names, father names, and CNIC numbers are copied verbatim onto Form II before signing.",
  },
];

export default function DocumentsKarachiNikahPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    {
      name: "Documents Required for Nikah in Karachi",
      path: "/resources/documents-required-for-nikah-in-karachi",
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Documents Required for Nikah in Karachi (2027 Legal & TMC Checklist)",
    description:
      "Complete checklist of CNIC, age-proof, witness, and TMC/Cantonment documents required for a legally valid Nikah in Karachi, Sindh.",
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/resources/documents-required-for-nikah-in-karachi`,
  };

  const howToSchema = buildHowToSchema({
    name: "How to Prepare Documents for Nikah in Karachi",
    description:
      "4-step preparation guide to ensure your Karachi Nikah Nama is accepted by the Town Municipal Corporation (TMC) and NADRA without delays.",
    steps: DOC_STEPS.map((s) => ({ name: s.name, text: s.text })),
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: KARACHI_DOC_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink">
      <JsonLd data={[breadcrumb, articleSchema, howToSchema, faqSchema]} />
      <SiteHeader />

      <main>
        <PageHero
          badge="Karachi Legal Checklist · 2027"
          title="Documents Required for Nikah in Karachi (2027 Checklist)"
          description="Verify Sindh 18+ age rules, CNICs, witness requirements, prior marital proofs, and TMC/CBC paperwork before booking your Nikah Khawan in Karachi."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Karachi Nikah Documents" },
          ]}
          imageSrc="/images/resources/karachi-nikah-documents.jpg"
          imageAlt="Mazar-e-Quaid in Karachi representing official Nikah registration in Sindh"
          primaryCta={{
            label: "Book Karachi Nikah Khawan",
            href: "/traditional-nikah/karachi",
          }}
          secondaryCta={{
            label: "Karachi Hub",
            href: "/karachi",
          }}
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Direct Answer Callout */}
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <FileCheck2 className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Sindh Law Compliance (MFLO 1961 + Sindh Act 2013)
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink">
                What You Must Have Ready Before the Nikah Khawan Arrives
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                Karachi strictly enforces both the federal Muslim Family Laws
                Ordinance (MFLO) 1961 and the{" "}
                <strong className="text-brand-ink">
                  Sindh Child Marriage Restraint Act 2013
                </strong>
                . Missing a single document—such as an original 18+ CNIC, a
                witness copy, or a Divorce Effectiveness Certificate—can stop
                the Nikah Registrar from signing Form II and block your{" "}
                <Link
                  href="/resources/nadra-mrc-registration-process"
                  className="font-semibold text-brand-primary hover:underline"
                >
                  NADRA Marriage Registration Certificate (MRC)
                </Link>
                .
              </p>
            </div>

            <AeoSummaryTable
              headingId="karachi-doc-checklist"
              eyebrow="Quick Checklist"
              title="Karachi Nikah Document Checklist at a Glance"
              directAnswer="For a legally valid Nikah in Karachi, both spouses must be 18+ with original CNICs/passports, accompanied by two adult Muslim witnesses and any prior marital status certificates."
              rows={CHECKLIST_ROWS}
            />

            {/* 4-Step Verification */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-brand-ink">
                4-Step Pre-Ceremony Verification
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {DOC_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-brand-border bg-brand-surface p-5"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-accent-ink">
                      Step {item.step}
                    </span>
                    <h3 className="mt-1.5 font-serif text-lg font-bold text-brand-ink">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Karachi Jurisdiction Table */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-primary">
                <Building2 className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Karachi Local Authorities
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink">
                Where Your Karachi Nikah Nama Gets Registered (TMC vs. Cantonment)
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-brand-border bg-brand-surface-subtle text-xs uppercase text-brand-ink-secondary">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Authority</th>
                      <th className="px-5 py-3.5 font-semibold">Karachi Neighborhoods</th>
                      <th className="px-5 py-3.5 font-semibold">Filing Requirement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {JURISDICTION_ROWS.map((row) => (
                      <tr key={row.authority}>
                        <td className="px-5 py-4 font-semibold text-brand-ink">
                          {row.authority}
                        </td>
                        <td className="px-5 py-4 text-brand-ink-secondary">
                          {row.areas}
                        </td>
                        <td className="px-5 py-4 text-brand-ink-secondary">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Special Edge Cases */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-primary">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Special Cases &amp; Solutions
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink">
                Handling Common Document Edge Cases in Karachi
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {EDGE_CASES.map((ec) => (
                  <div
                    key={ec.title}
                    className="rounded-2xl border border-brand-border bg-brand-surface p-5"
                  >
                    <h3 className="font-serif text-base font-bold text-brand-ink">
                      {ec.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {ec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Red Flags */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-ink">
                    Common Mistakes That Block NADRA MRC &amp; Spouse Visas
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-brand-ink-secondary">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>
                        Spelling mismatches between CNICs, passports, and the
                        handwritten Urdu Nikah Nama.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>
                        Using an expired CNIC or booking an unlicensed officiant
                        outside the local TMC/CBC ward.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <span>
                        Leaving Columns 13–19 (Haq Mehr and special clauses)
                        blank during the ceremony.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 rounded-2xl border border-brand-border bg-brand-surface-warm p-6">
              <Link
                href="/traditional-nikah/karachi"
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary-hover"
              >
                <span>View Registered Karachi Nikah Khawans</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/resources/nikah-nama-columns-13-to-19-guide"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Nikah Nama Columns 13–19 Guide</span>
              </Link>
              <Link
                href="/resources/urgent-same-day-nikah-karachi"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Urgent Same-Day Nikah in Karachi</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={KARACHI_DOC_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
