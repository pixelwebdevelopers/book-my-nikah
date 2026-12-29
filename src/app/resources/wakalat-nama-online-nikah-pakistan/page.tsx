import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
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
  title: "Wakalat Nama for Online Nikah in Pakistan",
  description:
    "Learn how a Wakalat Nama (Special Power of Attorney) works for Online Nikah in Pakistan: who can act as Wakeel, Pakistani Embassy attestation steps, and required clauses.",
  path: "/resources/wakalat-nama-online-nikah-pakistan",
  type: "article",
  keywords: [
    "Wakalat Nama for Online Nikah Pakistan",
    "Special Power of Attorney Online Nikah",
    "Wakeel in Online Nikah Pakistan",
    "Embassy attestation Wakalat Nama Pakistan",
  ],
});

const WAKALAT_STEPS = [
  {
    step: "01",
    name: "Draft the Special Power of Attorney",
    text: "Include full names, CNIC/NICOP/passport numbers of the remote partner, the appointed Wakeel in Pakistan, and the intended spouse.",
  },
  {
    step: "02",
    name: "Sign Before Two Witnesses",
    text: "Sign the Wakalat Nama in the presence of two adult witnesses and attach copies of your passport/NICOP and Pakistani CNIC.",
  },
  {
    step: "03",
    name: "Attest at Pakistani Embassy / Consulate",
    text: "Visit the nearest Pakistani Embassy, High Commission, or Consulate abroad (or use an authorized e-attestation portal where available) to get it stamped.",
  },
  {
    step: "04",
    name: "Send Original to Pakistan & Sign Nikah Nama",
    text: "Courier the attested Wakalat Nama to your Wakeel in Pakistan. During the live video Nikah, the Wakeel signs Columns 7–11 and the register on your behalf.",
  },
];

const WAKALAT_FAQS = [
  {
    question: "Who can be appointed as a Wakeel in an Online Nikah?",
    answer:
      "Any adult, sane, trusted person residing in Pakistan—typically a father, brother, uncle, or close family representative—can be appointed as your Wakeel via a Wakalat Nama.",
  },
  {
    question: "Is Embassy attestation mandatory for a Wakalat Nama from abroad?",
    answer:
      "Yes. For the Union Council and Nikah Registrar in Pakistan to accept a Special Power of Attorney executed outside Pakistan, it should be attested by the Pakistani Embassy or Consulate in your country of residence (and counter-verified by MoFA in Pakistan if required).",
  },
  {
    question: "Can one Wakeel represent both the bride and the groom?",
    answer:
      "No. Under Islamic jurisprudence and Pakistani Nikah Nama procedure, if both the bride and groom are abroad, each partner should appoint their own separate Wakeel.",
  },
  {
    question: "How long does Embassy attestation of a Wakalat Nama take?",
    answer:
      "Most Pakistani Embassies and Consulates abroad attest a Special Power of Attorney on the same day or within 1 to 3 working days once you book an appointment with your original passport and NICOP.",
  },
  {
    question: "Should I send the original Wakalat Nama or a scanned copy to Pakistan?",
    answer:
      "While your Nikah Khawan can review a scanned copy beforehand, the Wakeel should hold the original Embassy-attested Wakalat Nama on the Nikah day so it can be attached to the Union Council file.",
  },
  {
    question: "What columns of the Nikah Nama record the Wakeel's details?",
    answer:
      "Columns 7 to 11 of the Pakistani Urdu Nikah Nama record the name, parentage, CNIC, and witnesses of the Wakeel representing the bride or groom.",
  },
];

export default function WakalatNamaGuidePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "Wakalat Nama for Online Nikah",
        path: "/resources/wakalat-nama-online-nikah-pakistan",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Wakalat Nama for Online Nikah in Pakistan — Special Power of Attorney Guide",
      description:
        "Complete guide to preparing and attesting a Wakalat Nama (Special Power of Attorney) for Online Nikah in Pakistan.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/wakalat-nama-online-nikah-pakistan`,
    },
    buildHowToSchema({
      name: "How to Prepare & Attest a Wakalat Nama for Online Nikah",
      description:
        "Four steps for overseas Pakistanis to authorize a Wakeel in Pakistan.",
      steps: WAKALAT_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: WAKALAT_FAQS.map((f) => ({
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
            { label: "Wakalat Nama Guide" },
          ]}
          badge="Online Nikah Legal Guide"
          title="Wakalat Nama for Online Nikah in Pakistan"
          description="How overseas brides and grooms authorize a trusted Wakeel (proxy) in Pakistan through an Embassy-attested Special Power of Attorney for a legally valid Online Nikah."
          imageSrc="/images/resources/wakalat-nama-guide.webp"
          imageAlt="Official Wakalat Nama Special Power of Attorney document with wax seal and Pakistani passport"
          primaryCta={{ label: "4-Step Process", href: "#wakalat-steps" }}
          secondaryCta={{
            label: "Main Online Nikah Page",
            href: "/online-nikah",
          }}
        />

        <AeoSummaryTable
          headingId="wakalat-summary"
          eyebrow="Quick Legal Reference"
          title="What Is a Wakalat Nama in Online Nikah?"
          directAnswer="A Wakalat Nama (Special Power of Attorney) is a legal document signed by an overseas bride or groom authorizing a trusted representative (Wakeel) in Pakistan to sign the official Nikah Nama register on their behalf during a live Online Nikah ceremony before two physical witnesses."
          rows={[
            { label: "Purpose", value: "Authorizes a Wakeel in Pakistan to sign the Nikah register" },
            { label: "Who Needs It", value: "Any bride or groom physically outside Pakistan during Nikah" },
            { label: "Where Attested", value: "Pakistani Embassy / High Commission / Consulate abroad" },
            { label: "Nikah Nama Columns", value: "Recorded in Columns 7–11 of the Urdu Nikah Nama" },
          ]}
          regulationNote={{
            lawName: "Legal & Shariah Safeguard",
            title: "Separate Wakeels if Both Are Abroad",
            details: [
              "If both the bride and groom are overseas, each must execute a separate Wakalat Nama naming a different Wakeel in Pakistan.",
              "Always confirm exact wording with your chosen BookMyNikah registrar before visiting the Embassy.",
            ],
          }}
        />

        <section id="wakalat-steps" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              4 Steps to Prepare Your Wakalat Nama
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WAKALAT_STEPS.map((item) => (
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
                  Essential Details Inside a Wakalat Nama
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-brand-ink-secondary">
                {[
                  "Full legal name, father's name, CNIC/NICOP, and passport number of the overseas spouse.",
                  "Full name, father's name, CNIC, and Pakistani address of the appointed Wakeel.",
                  "Full name and parentage of the intended bride or groom and agreed Haq Mehr.",
                  "Explicit authorization to represent, accept Ijab-o-Qubool, and sign the Nikah Nama.",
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
                  Online Nikah Country Guides
                </h2>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/online-nikah"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>Main Online Nikah Page</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/online-nikah/uk"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>Online Nikah from the UK</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/online-nikah/uae"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>Online Nikah from the UAE</span>
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                  </Link>
                  <Link
                    href="/online-nikah/usa"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>Online Nikah from the USA</span>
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
              Wakalat Nama FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={WAKALAT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
