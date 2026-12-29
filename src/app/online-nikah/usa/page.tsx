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
  title: "Online Nikah in Pakistan from USA — USCIS I-130 Guide",
  description:
    "Arrange a Shariah-compliant, legally registered Online Nikah in Pakistan from the USA (New York, Texas, California, Illinois)—with Wakalat Nama, NADRA MRC, and USCIS I-130 guidance.",
  path: "/online-nikah/usa",
  keywords: [
    "Online Nikah from USA",
    "Online Nikah Pakistan for US citizens",
    "USCIS I-130 Pakistani Online Nikah",
    "Proxy marriage USCIS consummation rule",
    "Pakistan Embassy Washington Wakalat Nama",
  ],
});

const USA_STEPS = [
  {
    step: "01",
    name: "Book a Licensed Pakistani Nikah Khawan",
    text: "Select a verified Online Nikah Khawan on BookMyNikah who coordinates with your family and two adult Muslim witnesses in Pakistan.",
  },
  {
    step: "02",
    name: "Attest Wakalat Nama at US Consulates",
    text: "Execute a Special Power of Attorney (Wakalat Nama) appointing your Wakeel in Pakistan, attested via the Pakistan Embassy in Washington DC or Consulates in New York, Chicago, Houston, or Los Angeles.",
  },
  {
    step: "03",
    name: "Live Video Nikah (EST/PST to PKT)",
    text: "Hold the live Google Meet or Zoom ceremony—US morning hours (8:00 AM–11:00 AM EST) align smoothly with evening slots in Pakistan (6:00 PM–9:00 PM PKT).",
  },
  {
    step: "04",
    name: "NADRA MRC & USCIS Consummation Rule",
    text: "Collect your computerized NADRA MRC and certified English translation. For USCIS Form I-130, ensure the couple meets in person after the proxy/online Nikah before filing.",
  },
];

const USA_FAQS = [
  {
    question: "Does USCIS accept an Online Nikah for a CR-1 / I-130 Spouse Visa?",
    answer:
      "Under US immigration law (INA Section 101(a)(35)), a proxy or online marriage is recognized for USCIS Form I-130 only after it is legally registered (with NADRA MRC) AND the spouses have met in person / consummated the marriage after the ceremony date.",
  },
  {
    question: "Where can I attest a Wakalat Nama in the United States?",
    answer:
      "Pakistani Americans can attest a Special Power of Attorney at the Embassy of Pakistan in Washington DC or the Consulates General in New York, Chicago, Houston, or Los Angeles.",
  },
  {
    question: "What is the best time to schedule a US-to-Pakistan Online Nikah?",
    answer:
      "Pakistan (PKT) is 9–10 hours ahead of US Eastern Time and 12–13 hours ahead of US Pacific Time. Early morning US slots (8:00 AM–10:30 AM EST) work best for evening family gatherings in Pakistan.",
  },
  {
    question: "How do I satisfy the USCIS consummation requirement after an Online Nikah?",
    answer:
      "After your Online Nikah is legally registered in Pakistan, both spouses must meet in person (for example, in Pakistan, the US, or a third country) and retain travel stamps, boarding passes, and photos before filing Form I-130.",
  },
  {
    question: "Can US citizens use their US Passport for the Pakistani Nikah Nama?",
    answer:
      "Yes. If you do not hold a Pakistani CNIC/NICOP, your valid US Passport number can be recorded in the Nikah Nama and NADRA MRC.",
  },
  {
    question: "Do both spouses need separate Wakeels if both are in the USA?",
    answer:
      "Yes. When both bride and groom are in the US, each partner must execute a separate Consulate-attested Wakalat Nama appointing two different Wakeels in Pakistan.",
  },
];

export default function OnlineNikahUsaPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Online Nikah", path: "/online-nikah" },
      { name: "United States", path: "/online-nikah/usa" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Online Nikah in Pakistan for USA Residents",
      serviceType: "Remote Video Online Nikah & Proxy Registration",
      areaServed: ["United States", "Pakistan"],
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/online-nikah/usa`,
    },
    buildHowToSchema({
      name: "How to Arrange an Online Nikah in Pakistan from the USA",
      description:
        "Four steps for US residents to complete an Online Nikah with Wakalat Nama, NADRA MRC, and USCIS guidance.",
      steps: USA_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: USA_FAQS.map((f) => ({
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
            { label: "United States" },
          ]}
          badge="USA to Pakistan · EST / CST / PST"
          title="Online Nikah in Pakistan from the USA"
          description="Conduct a Shariah-compliant, legally registered Online Nikah in Pakistan from New York, Texas, Illinois, or California—with Wakalat Nama attestation, NADRA MRC, and USCIS I-130 guidance."
          imageSrc="/images/service-online.webp"
          imageAlt="Overseas Pakistani video Nikah call setup for USA residents"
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
          headingId="usa-nikah-summary"
          eyebrow="USA Overseas Guide"
          title="Online Nikah & USCIS Requirements for US Residents"
          directAnswer="Pakistani Americans can complete a valid Islamic and Pakistani Online Nikah via Google Meet or Zoom using an attested Wakalat Nama and two witnesses in Pakistan. For USCIS Form I-130 spouse sponsorship, US immigration law additionally requires that the spouses meet in person after the ceremony before filing."
          rows={[
            { label: "Time Difference", value: "PKT is +9–10 hrs (EST) / +12–13 hrs (PST) ahead" },
            { label: "Proxy Document", value: "Wakalat Nama via Pakistan Embassy DC / Consulates" },
            { label: "Witnesses", value: "2 adult Muslim witnesses physically present in Pakistan" },
            { label: "USCIS I-130 Rule", value: "Valid NADRA MRC + in-person meeting after Nikah date" },
          ]}
          regulationNote={{
            lawName: "USCIS INA 101(a)(35)",
            title: "Crucial USCIS Proxy Marriage Note",
            details: [
              "While an Online Nikah is immediately valid in Islam and Pakistani law, USCIS requires proof that the couple met physically after the Nikah before approving an I-130 petition.",
              "Keep boarding passes, passport entry stamps, and photos from your post-Nikah visit alongside your NADRA MRC.",
            ],
          }}
        />

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Online Nikah Works from the United States
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {USA_STEPS.map((item) => (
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
                href="/resources/nadra-mrc-registration-process"
                className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>NADRA MRC Registration Guide</span>
                <ArrowRight className="h-4 w-4 text-brand-primary" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              USA Online Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={USA_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
