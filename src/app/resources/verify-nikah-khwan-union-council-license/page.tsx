import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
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
  title: "How to Verify a Nikah Khawan's License",
  description:
    "Protect your marriage registration in Pakistan: learn the 4-point checklist to verify a Nikah Khawan's Union Council or Cantonment Board license, bound register, and ward stamp.",
  path: "/resources/verify-nikah-khwan-union-council-license",
  type: "article",
  keywords: [
    "Verify Nikah Khawan license Pakistan",
    "Licensed Nikah Registrar Union Council check",
    "Fake Nikah Khawan warning Pakistan",
    "Check Nikah Registrar registration",
  ],
});

const VERIFY_STEPS = [
  {
    step: "01",
    name: "Ask for License Number & Issuing Ward",
    text: "Under Section 5(2) of MFLO 1961, every licensed Nikah Registrar holds a written license issued by a specific Union Council or Cantonment Board. Ask for the license number and ward name.",
  },
  {
    step: "02",
    name: "Inspect the Bound Official Nikah Register",
    text: "A genuine Nikah Registrar uses a serially numbered, Union Council-issued bound Nikah register (Form II)—not loose photocopied sheets.",
  },
  {
    step: "03",
    name: "Verify Registrar Stamp & Copy 4 Filing",
    text: "Confirm the official rubber stamp includes the Registrar's name, license number, and Union Council/Cantonment title, and confirm when Copy 4 will be deposited.",
  },
  {
    step: "04",
    name: "Confirm NADRA CRMS Entry Receipt",
    text: "After the ceremony, follow up with the Union Council or Cantonment Board office to verify your Nikah Nama serial number is logged for NADRA MRC issuance.",
  },
];

const RED_FLAGS = [
  "Refuses to share their Union Council / Cantonment Board license number or ward.",
  "Brings loose single-page Nikah Nama printouts instead of a bound, serially numbered register.",
  "Offers to leave Haq Mehr or Columns 13–19 blank 'to fill in later'.",
  "Claims a NADRA MRC cannot be issued for your marriage without extra unofficial payments.",
];

const VERIFY_FAQS = [
  {
    question: "Can any Maulana or Masjid Imam sign an official Pakistani Nikah Nama?",
    answer:
      "Any qualified scholar can lead the religious Nikah Khutbah, but ONLY a government-licensed Nikah Registrar (Nikah Khawan) authorized under Section 5 of MFLO 1961 can legally register the Nikah Nama in the Union Council register.",
  },
  {
    question: "What happens if an unlicensed person conducts and signs our Nikah Nama?",
    answer:
      "While the Islamic Nikah may be valid if witnesses and consent were present, an unlicensed person's Nikah Nama will be rejected by the Union Council, preventing you from getting a NADRA MRC or spouse visa without lengthy court rectification.",
  },
  {
    question: "How does BookMyNikah help with verification?",
    answer:
      "BookMyNikah screens Nikah Khawans for active Union Council or Cantonment Board registration, CNIC identity, and local coverage across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
  },
  {
    question: "Can a Nikah Khawan licensed in one city register a Nikah in another city?",
    answer:
      "Under MFLO 1961, a Nikah Registrar is licensed for a specific Union Council or Cantonment ward. Always book a Nikah Khawan licensed for the city and jurisdiction where your ceremony takes place.",
  },
  {
    question: "What should the Nikah Registrar's official stamp show?",
    answer:
      "The official stamp on your Nikah Nama should clearly state the Nikah Registrar's full name, license number, and the exact Union Council or Cantonment Board ward.",
  },
  {
    question: "When should we receive our bride and groom copies of the Nikah Nama?",
    answer:
      "Copy 2 (Bride) and Copy 3 (Groom) should be handed over immediately after signatures at the ceremony, while Copy 4 is deposited with the Union Council for NADRA MRC.",
  },
];

export default function VerifyNikahKhwanLicensePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      {
        name: "Verify Nikah Khawan License",
        path: "/resources/verify-nikah-khwan-union-council-license",
      },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "How to Verify a Nikah Khawan's Union Council License Before Signing",
      description:
        "4-step checklist and red flags to verify a licensed Nikah Registrar in Pakistan under MFLO 1961.",
      author: { "@type": "Organization", name: siteConfig.name },
      publisher: { "@type": "Organization", name: siteConfig.name },
      mainEntityOfPage: `${siteConfig.url}/resources/verify-nikah-khwan-union-council-license`,
    },
    buildHowToSchema({
      name: "How to Verify a Nikah Khawan's License in Pakistan",
      description:
        "Four verification checks before signing your Pakistani Nikah Nama.",
      steps: VERIFY_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: VERIFY_FAQS.map((f) => ({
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
            { label: "Verify Nikah Khawan License" },
          ]}
          badge="Family Protection Guide"
          title="How to Verify a Nikah Khawan's License Before Signing"
          description="Ensure your marriage is legally recorded without Union Council delays: check these 4 official verification signals and spot common red flags before your ceremony."
          imageSrc="/images/nikah-khwans-hero.webp"
          imageAlt="Licensed Pakistani Nikah Registrar reviewing an official bound Nikah register"
          primaryCta={{ label: "4-Point Checklist", href: "#verify-steps" }}
          secondaryCta={{
            label: "Browse Verified Nikah Khawans",
            href: "/nikah-khawans",
          }}
        />

        <AeoSummaryTable
          headingId="verify-summary"
          eyebrow="Quick Verification"
          title="How Do You Know a Nikah Khawan Is Licensed in Pakistan?"
          directAnswer="A licensed Nikah Khawan (Nikah Registrar) in Pakistan holds an official license issued under Section 5 of MFLO 1961 by a Union Council or Cantonment Board, carries a serially numbered bound Form II Nikah register, and affixes a ward-specific official stamp matching their license."
          rows={[
            { label: "Legal Authority", value: "Section 5(2), Muslim Family Laws Ordinance 1961" },
            { label: "Issuing Body", value: "Local Union Council or Cantonment Board" },
            { label: "Register Format", value: "Serially numbered bound 4-part Nikah Nama book" },
            { label: "Confirmation Step", value: "Verify Copy 4 entry at UC for NADRA MRC" },
          ]}
          regulationNote={{
            lawName: "Religious vs. Legal Role",
            title: "Can an Unlicensed Imam Register a Marriage?",
            details: [
              "A family scholar or masjid Imam can recite the Khutbah, but a licensed Nikah Registrar must record and stamp the official Form II register for NADRA MRC eligibility.",
              "BookMyNikah lists verified registrars across all 6 target cities.",
            ],
          }}
        />

        <section id="verify-steps" className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              4-Point Verification Checklist
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VERIFY_STEPS.map((item) => (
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

        {/* Red Flags & Next Steps */}
        <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="rounded-2xl border border-brand-border bg-brand-surface-warm p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-5 w-5 text-brand-accent-ink" />
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  4 Red Flags to Watch Out For
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm text-brand-ink-secondary">
                {RED_FLAGS.map((flag) => (
                  <li key={flag} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-bg p-6 sm:p-8 lg:col-span-5">
              <div>
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Book Verified Registrars Directly
                </h2>
                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    href="/nikah-khawans"
                    className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-surface px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-accent"
                  >
                    <span>Browse All Verified Nikah Khawans</span>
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
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  {["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan"].map(
                    (city) => (
                      <Link
                        key={city}
                        href={`/traditional-nikah/${city.toLowerCase()}`}
                        className="rounded-full border border-brand-border bg-brand-surface px-3 py-1 font-medium text-brand-primary hover:border-brand-accent"
                      >
                        {city}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              License Verification FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={VERIFY_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
