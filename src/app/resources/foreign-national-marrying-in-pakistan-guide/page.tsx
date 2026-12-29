import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, Globe } from "lucide-react";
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
  title: "Foreign National Marrying in Pakistan Guide",
  description:
    "Complete legal checklist for foreign citizens or dual nationals marrying in Pakistan: valid passport & visa, Single Status / Embassy NOC, Nikah Nama registration, NADRA MRC, and MoFA attestation.",
  path: "/resources/foreign-national-marrying-in-pakistan-guide",
  type: "article",
  keywords: [
    "Foreign national marrying in Pakistan",
    "Embassy NOC for marriage in Pakistan",
    "Single status certificate marriage Pakistan",
    "Foreigner court marriage Pakistan documents",
  ],
});

const FOREIGN_STEPS = [
  {
    step: "01",
    name: "Confirm Valid Passport, Visa & Legal Entry",
    text: "The foreign partner must hold a valid passport and valid Pakistani visa (or POC/NICOP for dual-origin citizens) with clear entry stamp.",
  },
  {
    step: "02",
    name: "Prepare Single Status / Embassy NOC (If Required)",
    text: "Many Union Councils and foreign embassies require a Certificate of No Impediment / Single Status Affidavit attested by the foreign national's home country or embassy in Islamabad.",
  },
  {
    step: "03",
    name: "Conduct Nikah & Register Urdu Nikah Nama",
    text: "Complete the Nikah before a licensed Nikah Khawan with two adult Muslim witnesses, recording passport numbers cleanly in the Nikah Nama.",
  },
  {
    step: "04",
    name: "Collect NADRA MRC, Translation & MoFA Stamp",
    text: "Obtain the computerized NADRA MRC from the Union Council, prepare a certified English translation, and get MoFA attestation for embassy registration.",
  },
];

const FOREIGN_FAQS = [
  {
    question: "Can a foreign national marry a Pakistani citizen in Pakistan?",
    answer:
      "Yes. A foreign national can legally marry a Pakistani citizen in Pakistan under MFLO 1961 (if both are Muslim) or applicable civil/personal law, using their valid passport, valid Pakistani visa, and supporting single-status documentation.",
  },
  {
    question: "Is an Embassy NOC or Single Status Certificate mandatory?",
    answer:
      "Requirements depend on your Union Council and the foreign partner's home embassy. Even where a local registrar accepts a sworn single-status affidavit, having an Embassy-attested Certificate of No Impediment prevents issues when registering the marriage back home.",
  },
  {
    question: "What if one partner is a non-Muslim converting to Islam before Nikah?",
    answer:
      "If a partner embraces Islam prior to an Islamic Nikah, they must do so voluntarily and may obtain a formal Shahadah/conversion certificate if requested for documentation clarity.",
  },
  {
    question: "Can a foreign national do an Online Nikah with a Pakistani citizen?",
    answer:
      "Yes, if the foreign partner is outside Pakistan, they can appoint a Wakeel in Pakistan via an Embassy-attested Wakalat Nama; however, check destination country immigration rules (e.g., US/Canada proxy rules) first.",
  },
  {
    question: "How is a foreign national's passport recorded on the Urdu Nikah Nama?",
    answer:
      "In the Nikah Nama identity fields where CNIC numbers are written, the Nikah Khawan records the foreign spouse's full legal name as on their passport along with their valid passport number and nationality.",
  },
  {
    question: "Do foreign nationals need MoFA attestation on the NADRA MRC?",
    answer:
      "Yes. Once the Union Council issues the computerized NADRA MRC, getting it attested by MoFA Pakistan and your home embassy in Islamabad is typically required to register the marriage abroad.",
  },
];

export default function ForeignNationalMarriageGuidePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "Foreign National Marrying in Pakistan",
        path: "/resources/foreign-national-marrying-in-pakistan-guide",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Foreign National Marrying in Pakistan — Passport, Visa & Embassy NOC Checklist",
      description:
        "Step-by-step legal guide and document checklist for foreign citizens marrying in Pakistan.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/foreign-national-marrying-in-pakistan-guide`,
    },
    buildHowToSchema({
      name: "How a Foreign National Can Legally Marry in Pakistan",
      description:
        "Four steps for foreign citizens marrying in Pakistan from passport/NOC prep to NADRA MRC and MoFA.",
      steps: FOREIGN_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FOREIGN_FAQS.map((f) => ({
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
            { label: "Foreign National Marriage Guide" },
          ]}
          badge="International & Embassy Guide"
          title="Foreign National Marrying in Pakistan: Complete Checklist"
          description="Everything international couples need to prepare—valid passport & visa, Single Status / Embassy NOC, Urdu Nikah Nama, NADRA MRC, and MoFA attestation."
          imageSrc="/images/resources/mofa-attestation-guide.webp"
          imageAlt="Passport and official marriage registration folder for foreign nationals in Pakistan"
          primaryCta={{ label: "4-Step Process", href: "#foreign-steps" }}
          secondaryCta={{
            label: "MoFA Attestation Guide",
            href: "/resources/mofa-attestation-nikah-nama-nadra-mrc",
          }}
        />

        <AeoSummaryTable
          headingId="foreign-summary"
          eyebrow="Quick Checklist"
          title="What Documents Does a Foreigner Need to Marry in Pakistan?"
          directAnswer="A foreign national marrying in Pakistan needs a valid passport, valid Pakistani visa (or POC/NICOP), a Single Status / Certificate of No Impediment (attested by their Embassy if required), two adult Muslim witnesses, and a licensed Nikah Khawan to register the Nikah Nama for a computerized NADRA MRC."
          rows={[
            { label: "Identity Proof", value: "Valid Foreign Passport + Valid Pakistani Visa / Entry Stamp" },
            { label: "Marital Eligibility", value: "Single Status Certificate / Embassy NOC / Prior Divorce Decree" },
            { label: "Pakistani Partner", value: "Original valid CNIC / NICOP (18+ years)" },
            { label: "Post-Nikah Steps", value: "NADRA MRC + English Translation + MoFA Attestation" },
          ]}
          regulationNote={{
            lawName: "Islamabad & Embassy Tip",
            title: "Check Home Embassy Rules First",
            details: [
              "Some embassies in Islamabad require their citizen to apply for a Certificate of No Impediment before the Nikah date.",
              "Ensure passport numbers are entered accurately in the Nikah Nama where CNIC fields appear.",
            ],
          }}
        />

        <section id="foreign-steps" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              4-Step Legal Process for Foreign Nationals
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FOREIGN_STEPS.map((item) => (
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

        <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-5 w-5 text-brand-primary" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Complete Document Checklist
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-brand-ink-secondary">
                {[
                  "Foreign partner's original passport and valid Pakistani visa/entry record.",
                  "Certificate of No Impediment / Single Status Affidavit (or Embassy NOC).",
                  "Pakistani partner's original valid CNIC / NICOP.",
                  "Original CNICs of two adult Muslim witnesses present in Pakistan.",
                  "Official Divorce Decree or Death Certificate if either partner was previously married.",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-bg p-6 sm:p-8 lg:col-span-5">
              <div>
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Helpful Related Pages
                </h2>
                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    href="/court-marriage/islamabad"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>Court Marriage in Islamabad (ICT)</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/resources/mofa-attestation-nikah-nama-nadra-mrc"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>MoFA &amp; Embassy Attestation</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/resources/nadra-mrc-registration-process"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>NADRA MRC Registration Guide</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Foreign National Marriage FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={FOREIGN_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
