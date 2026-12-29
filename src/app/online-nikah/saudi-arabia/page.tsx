import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
import { OnlineNikahProvidersSection } from "@/components/services/OnlineNikahProvidersSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Online Nikah in Pakistan from Saudi Arabia — Legal Guide",
  description:
    "Arrange a Shariah-compliant, legally registered Online Nikah in Pakistan from Saudi Arabia—with Wakalat Nama attestation, NADRA MRC, MoFA, and Saudi Embassy Iqama visa guidance.",
  path: "/online-nikah/saudi-arabia",
  keywords: [
    "Online Nikah from Saudi Arabia",
    "Online Nikah Pakistan from Riyadh Jeddah Dammam",
    "Saudi family visa marriage certificate attestation Pakistan",
    "Saudi Embassy Islamabad Nikah Nama attestation",
  ],
});

const KSA_STEPS = [
  {
    step: "01",
    name: "Select a Verified Pakistani Nikah Khawan",
    text: "Book an Online Nikah Khawan on BookMyNikah who coordinates with your family and two adult Muslim witnesses in Pakistan.",
  },
  {
    step: "02",
    name: "Attest Wakalat Nama in Saudi Arabia",
    text: "Issue a Special Power of Attorney (Wakalat Nama) to your Wakeel in Pakistan through the Pakistan Embassy in Riyadh or Consulate General in Jeddah.",
  },
  {
    step: "03",
    name: "Live Video Nikah (AST to PKT)",
    text: "Join via Google Meet, Zoom, or WhatsApp Video—Pakistan (PKT) is just 2 hours ahead of Saudi Arabia (AST).",
  },
  {
    step: "04",
    name: "NADRA MRC, MoFA & Saudi Embassy Stamp",
    text: "Obtain your computerized NADRA MRC, complete MoFA attestation in Pakistan, and submit via authorized agencies (Etimad/Saudi Embassy) for Iqama family sponsorship.",
  },
];

const KSA_FAQS = [
  {
    question: "Is an Online Nikah registered in Pakistan accepted for a Saudi Family Visa?",
    answer:
      "Yes, once the marriage is entered into the Union Council register and issued as a computerized NADRA MRC with MoFA Pakistan and Saudi Embassy / Saudi MOFA attestation.",
  },
  {
    question: "Where can overseas Pakistanis in Saudi Arabia attest a Wakalat Nama?",
    answer:
      "You can attest your Wakalat Nama at the Embassy of Pakistan in Riyadh or the Consulate General of Pakistan in Jeddah.",
  },
  {
    question: "What is the time difference between Saudi Arabia and Pakistan?",
    answer:
      "Pakistan (PKT) is 2 hours ahead of Saudi Arabia (AST), making weekend and evening family ceremonies easy to coordinate.",
  },
  {
    question: "Is an Arabic translation required for Saudi Iqama family visa?",
    answer:
      "Often yes—check with your local Saudi visa/Etimad center whether an Arabic-translated and MoFA-attested NADRA MRC is required alongside the English/Urdu originals.",
  },
  {
    question: "Can a woman in Saudi Arabia appoint her father in Pakistan as Wakeel?",
    answer:
      "Yes. Appointing a father or brother in Pakistan as Wakeel via an Embassy-attested Wakalat Nama is a standard and widely accepted practice.",
  },
  {
    question: "How long does Union Council registration take after a Saudi-to-Pakistan Online Nikah?",
    answer:
      "Once the Nikah Khawan completes the live ceremony and signs with your Wakeel and two witnesses, the computerized NADRA MRC is typically issued within 3 to 7 working days.",
  },
];

export default function OnlineNikahSaudiPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Online Nikah", path: "/online-nikah" },
      { name: "Saudi Arabia", path: "/online-nikah/saudi-arabia" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Online Nikah in Pakistan for Saudi Arabia Residents",
      serviceType: "Remote Video Online Nikah & Proxy Registration",
      areaServed: ["Saudi Arabia", "Pakistan"],
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/online-nikah/saudi-arabia`,
    },
    buildHowToSchema({
      name: "How to Arrange an Online Nikah in Pakistan from Saudi Arabia",
      description:
        "Four steps for Riyadh, Jeddah, and Dammam residents to complete an Online Nikah and Iqama visa attestation.",
      steps: KSA_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: KSA_FAQS.map((f) => ({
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
            { label: "Online Nikah", href: "/online-nikah" },
            { label: "Saudi Arabia" },
          ]}
          badge="Saudi Arabia to Pakistan · AST (+2 hrs PKT)"
          title="Online Nikah in Pakistan from Saudi Arabia"
          description="Conduct a Shariah-compliant Online Nikah from Riyadh, Jeddah, Dammam, or Makkah with a licensed Pakistani Nikah Khawan, Wakalat Nama guidance, and Iqama-ready NADRA MRC."
          imageSrc="/images/resources/mofa-attestation-guide.webp"
          imageAlt="Evening Online Nikah video call setup for Saudi Arabia residents"
          primaryCta={{
            label: "Book Online Nikah Khawan",
            href: "#online-registrars",
          }}
          secondaryCta={{
            label: "Main Online Nikah Page",
            href: "/online-nikah",
          }}
        />

        <OnlineNikahProvidersSection />

        <AeoSummaryTable
          headingId="ksa-nikah-summary"
          eyebrow="Saudi Arabia Guide"
          title="Online Nikah & Iqama Visa Requirements for Saudi Residents"
          directAnswer="Pakistani expatriates in Riyadh, Jeddah, and Dammam can legally complete an Online Nikah in Pakistan by issuing an attested Wakalat Nama to a Wakeel in Pakistan, holding the live video ceremony before two witnesses, and attesting the NADRA MRC at MoFA Pakistan and the Saudi Embassy."
          rows={[
            { label: "Time Difference", value: "PKT is +2 hours ahead of Saudi Arabia (AST)" },
            { label: "Proxy Document", value: "Wakalat Nama via Pakistan Embassy Riyadh / Consulate Jeddah" },
            { label: "Witnesses", value: "2 adult Muslim witnesses physically present in Pakistan" },
            { label: "Iqama Visa Attestation", value: "NADRA MRC -> MoFA Pakistan -> Saudi Embassy / Etimad" },
          ]}
          regulationNote={{
            lawName: "Saudi Visa Attestation",
            title: "Iqama Family Visa Checklist",
            details: [
              "Ensure your Urdu Nikah Nama is cleanly translated into English/Arabic as required for Saudi Embassy attestation.",
              "Verify that both spouses' passport numbers and names match the NADRA MRC before submitting to MoFA.",
            ],
          }}
        />

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Online Nikah Works from Saudi Arabia
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {KSA_STEPS.map((item) => (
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
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Related Online Nikah &amp; Attestation Guides
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Link
                href="/online-nikah"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Main Online Nikah Page &amp; Registrars</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
              <Link
                href="/resources/wakalat-nama-online-nikah-pakistan"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Wakalat Nama (Proxy) Guide</span>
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
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Saudi Arabia Online Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={KSA_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
