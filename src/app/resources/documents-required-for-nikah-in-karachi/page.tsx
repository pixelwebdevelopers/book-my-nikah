import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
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
  title: "Documents Required for Nikah in Karachi (2027 Checklist)",
  description:
    "Complete 2027 checklist of documents required for Nikah in Karachi under Sindh law: CNICs, 18+ age proof, witnesses, Talaq Nama, Haq Mehr details, and TMC/CBC filing.",
  path: "/resources/documents-required-for-nikah-in-karachi",
  type: "article",
  keywords: [
    "Documents required for Nikah in Karachi",
    "Karachi Nikah Nama documents checklist",
    "Sindh 18+ Nikah age requirement",
    "Nikah Khawan Karachi documents",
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
    text: "Two adult Muslim witnesses (or one male and two female witnesses under Pakistani practice) must attend with original CNICs and sign the Nikah Nama.",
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
    label: "Witnesses",
    value: "2 adult Muslim witnesses with original CNICs & clear copies",
  },
  {
    label: "Bride's Guardian / Vakil",
    value: "Father/Wali CNIC copy (plus Wakeel CNIC if Online/Proxy Nikah)",
  },
  {
    label: "Divorced / Widowed",
    value: "Official Union Council Talaq Effectiveness Certificate or Death Certificate",
  },
  {
    label: "Second Marriage (Groom)",
    value: "Written Arbitration Council permission under Section 6 of MFLO 1961",
  },
  {
    label: "Foreign National Spouse",
    value: "Passport, valid Pakistani visa, and Embassy No-Objection / Single Status Certificate",
  },
];

const KARACHI_DOC_FAQS = [
  {
    question: "Can a Nikah take place in Karachi if one partner does not have a CNIC yet?",
    answer:
      "Under the Sindh Child Marriage Restraint Act 2013, both bride and groom must be at least 18 years old. A licensed Karachi Nikah Khawan requires a valid CNIC, NICOP, or valid passport to verify age before solemnizing and registering the Nikah.",
  },
  {
    question: "Are photocopies of CNICs enough on the day of Nikah in Karachi?",
    answer:
      "Photocopies are needed for the Nikah Khawan's file and Town Municipal Corporation (TMC) submission, but the Nikah Registrar must inspect original CNICs at the ceremony to verify identities.",
  },
  {
    question: "What documents are needed in Karachi if the bride or groom is divorced?",
    answer:
      "You must provide the official Union Council Divorce Effectiveness Certificate (issued after the 90-day Iddat/Arbitration Council period) or a NADRA-verified judicial Khula decree.",
  },
  {
    question: "Which authority registers the Nikah Nama after a Karachi ceremony?",
    answer:
      "Depending on your neighborhood, the licensed Nikah Khawan submits Copy 4 to the relevant Town Municipal Corporation (TMC) Union Council or the Clifton/Karachi Cantonment Board (CBC/KCB) for NADRA MRC issuance.",
  },
  {
    question: "Do witnesses in Karachi have to be blood relatives?",
    answer:
      "No. Witnesses can be any two sane, adult Muslim individuals (friends, colleagues, or relatives) who hold valid CNICs and are physically present at the Nikah assembly.",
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
    headline: "Documents Required for Nikah in Karachi (2027 Checklist)",
    description:
      "Complete checklist of CNIC, age-proof, witness, and Union Council documents required for a legally valid Nikah in Karachi, Sindh.",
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
          badge="Karachi Legal Checklist"
          title="Documents Required for Nikah in Karachi (2027)"
          description="Verify Sindh 18+ age rules, CNICs, witness requirements, and TMC/CBC paperwork before booking your Nikah Khawan in Karachi."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Karachi Nikah Documents" },
          ]}
          imageSrc="/images/city-karachi.webp"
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
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <FileCheck2 className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Sindh Law Compliance
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink">
                Why Document Preparation Matters in Karachi
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                Karachi follows both the federal Muslim Family Laws Ordinance
                (MFLO) 1961 and the{" "}
                <strong className="text-brand-ink">
                  Sindh Child Marriage Restraint Act 2013
                </strong>
                . Missing a single document—such as a valid 18+ CNIC, a witness
                copy, or a Divorce Effectiveness Certificate—can delay your
                Town Municipal Corporation (TMC) entry and block your NADRA
                Marriage Registration Certificate (MRC).
              </p>
            </div>

            <AeoSummaryTable
              headingId="karachi-doc-checklist"
              eyebrow="Quick Checklist"
              title="Karachi Nikah Document Checklist at a Glance"
              directAnswer="For a legally valid Nikah in Karachi, both spouses must be 18+ with original CNICs/passports, accompanied by two adult Muslim witnesses and any prior marital status certificates."
              rows={CHECKLIST_ROWS}
            />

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

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-ink">
                    Common Mistakes That Delay NADRA MRC in Karachi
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
                        Using an expired CNIC or submitting a Nikah Nama from an
                        unregistered Nikah Khawan outside the local TMC/CBC
                        ward.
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
                href="/resources/nadra-mrc-registration-process"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Read NADRA MRC Filing Guide</span>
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
