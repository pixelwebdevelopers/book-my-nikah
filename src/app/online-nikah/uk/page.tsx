import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Globe, ShieldCheck } from "lucide-react";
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
  title: "Online Nikah in Pakistan from UK — Legal & Visa Guide",
  description:
    "Conduct a Shariah-compliant, legally registered Online Nikah in Pakistan from London, Birmingham, Manchester, or Bradford—with Wakalat Nama attestation, NADRA MRC, and UK spouse visa guidance.",
  path: "/online-nikah/uk",
  keywords: [
    "Online Nikah from UK",
    "Online Nikah Pakistan from London Birmingham Manchester",
    "UK spouse visa Pakistani Online Nikah",
    "Pakistan High Commission London Wakalat Nama",
    "Legal Online Nikah for British Pakistanis",
  ],
});

const UK_STEPS = [
  {
    step: "01",
    name: "Book a Licensed Pakistani Nikah Khawan",
    text: "Select a verified Nikah Registrar on BookMyNikah who coordinates with your family and two adult Muslim witnesses in Pakistan.",
  },
  {
    step: "02",
    name: "Prepare & Attest Wakalat Nama in the UK",
    text: "The UK-based partner authorizes a trusted Wakeel in Pakistan via Special Power of Attorney (Wakalat Nama), attested at the Pakistan High Commission London or Consulates in Birmingham, Manchester, or Bradford.",
  },
  {
    step: "03",
    name: "Live Video Nikah (GMT/BST to PKT)",
    text: "Join via Google Meet or Zoom at a convenient UK morning/afternoon slot while your witnesses and Wakeel sign the official Urdu Nikah Nama in Pakistan.",
  },
  {
    step: "04",
    name: "NADRA MRC & UKVI Documentation",
    text: "Collect your Union Council computerized NADRA MRC, certified English translation of the Urdu Nikah Nama, and MoFA attestation for UK spouse visa filing.",
  },
];

const UK_FAQS = [
  {
    question: "Is an Online Nikah conducted in Pakistan accepted for a UK Spouse Visa?",
    answer:
      "A Nikah lawfully registered in Pakistan under MFLO 1961 with a valid Union Council NADRA Marriage Registration Certificate (MRC) is recognized as a valid foreign marriage. Always ensure you retain the computerized NADRA MRC, certified English translation of the Nikah Nama, and proof of genuine relationship for UKVI.",
  },
  {
    question: "Where can I attest a Wakalat Nama in the UK?",
    answer:
      "British Pakistanis can attest a Special Power of Attorney (Wakalat Nama) at the Pakistan High Commission in London or the Consulates General in Birmingham, Manchester, Glasgow, or Bradford.",
  },
  {
    question: "What is the best time slot for a UK-to-Pakistan Online Nikah?",
    answer:
      "Pakistan (PKT) is 4 to 5 hours ahead of the UK depending on BST/GMT. Morning ceremonies in London (9:00 AM–1:00 PM UK time) align smoothly with afternoon slots in Pakistan (1:00 PM–6:00 PM PKT).",
  },
  {
    question: "Do both partners need to be in the UK or can one be in Pakistan?",
    answer:
      "Either arrangement works: if one partner is in the UK and the other is in Pakistan, only the UK-based partner needs a Wakalat Nama; if both are in the UK, each appoints a separate Wakeel in Pakistan.",
  },
  {
    question: "Who can serve as witnesses for a UK-to-Pakistan Online Nikah?",
    answer:
      "Two adult, sane Muslim witnesses must be physically present in Pakistan with the licensed Nikah Khawan so they can hear the Ijab-o-Qubool and sign the official Urdu Nikah Nama.",
  },
  {
    question: "Do I need MoFA attestation on my NADRA MRC for a UK Spouse Visa?",
    answer:
      "While UKVI primarily checks the computerized NADRA MRC and certified English translation of the Urdu Nikah Nama, getting MoFA attestation in Pakistan adds strong authenticity.",
  },
];

export default function OnlineNikahUkPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Online Nikah", path: "/online-nikah" },
      { name: "United Kingdom", path: "/online-nikah/uk" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Online Nikah in Pakistan for UK Residents",
      serviceType: "Remote Video Online Nikah & Proxy Registration",
      areaServed: ["United Kingdom", "Pakistan"],
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/online-nikah/uk`,
    },
    buildHowToSchema({
      name: "How to Arrange an Online Nikah in Pakistan from the UK",
      description:
        "Four steps for British Pakistanis to complete a legal Online Nikah with Wakalat Nama and NADRA MRC.",
      steps: UK_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: UK_FAQS.map((f) => ({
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
            { label: "United Kingdom" },
          ]}
          badge="UK to Pakistan · GMT / BST"
          title="Online Nikah in Pakistan from the UK"
          description="Arrange a Shariah-compliant, legally registered Online Nikah in Pakistan from London, Birmingham, Manchester, or Bradford—complete with Wakeel guidance, Urdu Nikah Nama, and NADRA MRC."
          imageSrc="/images/service-online.webp"
          imageAlt="Overseas Pakistani video Nikah call setup for UK residents"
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
          headingId="uk-nikah-summary"
          eyebrow="UK Overseas Guide"
          title="Online Nikah Requirements for UK Residents"
          directAnswer="British Pakistanis can legally complete an Online Nikah in Pakistan via Google Meet or Zoom by appointing a trusted Wakeel (proxy) in Pakistan through an attested Wakalat Nama, having two adult Muslim witnesses physically present with the Nikah Khawan, and registering the Nikah Nama for a computerized NADRA MRC."
          rows={[
            { label: "Time Difference", value: "PKT is +4 hrs (BST) / +5 hrs (GMT) ahead of UK" },
            { label: "Proxy Document", value: "Wakalat Nama attested by Pakistan High Commission / Consulate" },
            { label: "Witnesses", value: "2 adult Muslim witnesses physically present in Pakistan" },
            { label: "UKVI Visa Documents", value: "NADRA MRC + Certified English Translation + MoFA" },
          ]}
          regulationNote={{
            lawName: "UKVI & Pakistani Law",
            title: "Important Notes for UK Spouse Visas",
            details: [
              "Ensure the bride and groom names on the NADRA MRC and English translation match British/Pakistani passports letter-for-letter.",
              "Keep video ceremony screenshots, travel history, and communication records alongside your NADRA MRC for UKVI Appendix FM.",
            ],
          }}
        />

        {/* 4 Steps */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Online Nikah Works from the UK
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {UK_STEPS.map((item) => (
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

        {/* Cross Links to Main Online Nikah & Guides */}
        <section className="border-y border-brand-border bg-brand-surface py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-xl font-bold text-brand-ink sm:text-2xl">
              Essential Guides &amp; Online Nikah Resources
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

        {/* FAQs */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              UK Online Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={UK_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
