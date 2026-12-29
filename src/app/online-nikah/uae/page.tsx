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
  title: "Online Nikah in Pakistan from UAE — Dubai & Abu Dhabi",
  description:
    "Arrange a Shariah-compliant, legally registered Online Nikah in Pakistan from Dubai, Abu Dhabi, or Sharjah—with Wakalat Nama attestation, NADRA MRC, MoFA, and UAE Embassy stamps.",
  path: "/online-nikah/uae",
  keywords: [
    "Online Nikah from UAE",
    "Online Nikah Pakistan from Dubai Abu Dhabi",
    "UAE family visa Pakistani marriage certificate",
    "UAE Embassy Islamabad marriage attestation",
    "Legal Online Nikah UAE residents",
  ],
});

const UAE_STEPS = [
  {
    step: "01",
    name: "Connect with a Pakistani Nikah Khawan",
    text: "Choose a verified Online Nikah Khawan on BookMyNikah who coordinates directly with your family and two adult Muslim witnesses in Pakistan.",
  },
  {
    step: "02",
    name: "Execute & Attest Wakalat Nama in UAE",
    text: "Prepare a Special Power of Attorney (Wakalat Nama) for your Wakeel in Pakistan, attested via the Pakistan Embassy in Abu Dhabi or Consulate General in Dubai.",
  },
  {
    step: "03",
    name: "Live Video Nikah (1-Hour Time Gap)",
    text: "Conduct the ceremony over Google Meet or Zoom—with UAE (GST) only 1 hour behind Pakistan (PKT), scheduling evening or weekend ceremonies is seamless.",
  },
  {
    step: "04",
    name: "NADRA MRC, MoFA & UAE Embassy Stamp",
    text: "Obtain your computerized NADRA MRC, get MoFA attestation in Pakistan, followed by UAE Embassy Islamabad and UAE MOFAIC attestation for family visa sponsorship.",
  },
];

const UAE_FAQS = [
  {
    question: "Is an Online Nikah valid for a UAE Family Residence Visa?",
    answer:
      "Yes, provided the marriage is legally registered in Pakistan with a computerized NADRA Marriage Registration Certificate (MRC) and attested through MoFA Pakistan, the UAE Embassy in Islamabad, and UAE MOFAIC.",
  },
  {
    question: "Where do UAE residents attest their Wakalat Nama?",
    answer:
      "Pakistani expats in Dubai, Sharjah, and the Northern Emirates can visit the Consulate General of Pakistan in Dubai, while Abu Dhabi residents can visit the Embassy of Pakistan in Abu Dhabi.",
  },
  {
    question: "What is the time difference between Dubai and Pakistan?",
    answer:
      "Pakistan Standard Time (PKT) is just 1 hour ahead of UAE Gulf Standard Time (GST), making live family coordination effortless.",
  },
  {
    question: "Do I need both the Urdu Nikah Nama and NADRA MRC attested for UAE?",
    answer:
      "Yes. For UAE family residence visa sponsorship, you should get your computerized NADRA MRC (and Urdu Nikah Nama translation) attested by MoFA Pakistan, the UAE Embassy in Islamabad, and UAE MOFAIC.",
  },
  {
    question: "Who can act as my Wakeel in Pakistan while I am in the UAE?",
    answer:
      "Any trusted adult relative or representative residing in Pakistan—such as a father, brother, or uncle—can act as your Wakeel using an Embassy-attested Wakalat Nama.",
  },
  {
    question: "Can witnesses join from Dubai or must they be in Pakistan?",
    answer:
      "Two adult Muslim witnesses must be physically present at the Nikah Khawan's location in Pakistan to witness the live video ceremony and sign the official Nikah register.",
  },
];

export default function OnlineNikahUaePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Online Nikah", path: "/online-nikah" },
      { name: "UAE", path: "/online-nikah/uae" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Online Nikah in Pakistan for UAE Residents",
      serviceType: "Remote Video Online Nikah & Proxy Registration",
      areaServed: ["United Arab Emirates", "Pakistan"],
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/online-nikah/uae`,
    },
    buildHowToSchema({
      name: "How to Arrange an Online Nikah in Pakistan from the UAE",
      description:
        "Four steps for Dubai and Abu Dhabi residents to complete an Online Nikah and UAE visa attestation.",
      steps: UAE_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: UAE_FAQS.map((f) => ({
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
            { label: "UAE" },
          ]}
          badge="UAE to Pakistan · GST (+1 hr PKT)"
          title="Online Nikah in Pakistan from the UAE"
          description="Complete your Shariah-compliant Online Nikah from Dubai, Abu Dhabi, or Sharjah with a licensed Pakistani Nikah Khawan, Wakalat Nama guidance, and UAE-ready NADRA MRC attestation."
          imageSrc="/images/resources/mofa-attestation-guide.webp"
          imageAlt="Evening Online Nikah video call setup for UAE and GCC residents"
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
          headingId="uae-nikah-summary"
          eyebrow="UAE Overseas Guide"
          title="Online Nikah & UAE Visa Attestation Requirements"
          directAnswer="Pakistani expats in Dubai, Abu Dhabi, and Sharjah can complete a legal Online Nikah in Pakistan by issuing an attested Wakalat Nama to a trusted representative in Pakistan, conducting the live video ceremony before two witnesses, and attesting the NADRA MRC at MoFA Pakistan, the UAE Embassy, and UAE MOFAIC."
          rows={[
            { label: "Time Difference", value: "PKT is only +1 hour ahead of UAE (GST)" },
            { label: "Proxy Document", value: "Wakalat Nama via Pakistan Embassy Abu Dhabi / Consulate Dubai" },
            { label: "Witnesses", value: "2 adult Muslim witnesses physically present in Pakistan" },
            { label: "UAE Visa Attestation", value: "NADRA MRC -> MoFA Pakistan -> UAE Embassy -> UAE MOFAIC" },
          ]}
          regulationNote={{
            lawName: "GCC Visa Compliance",
            title: "UAE Family Sponsorship Checklist",
            details: [
              "GCC residence visas strictly require the full attestation chain (MoFA Pakistan + UAE Embassy Islamabad + UAE MOFAIC).",
              "Never laminate your original NADRA MRC or Urdu Nikah Nama so embassy stamps can be affixed cleanly.",
            ],
          }}
        />

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Online Nikah Works from Dubai &amp; Abu Dhabi
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {UAE_STEPS.map((item) => (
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
              UAE Online Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={UAE_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
