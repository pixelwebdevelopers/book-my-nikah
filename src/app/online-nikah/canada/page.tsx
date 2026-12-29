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
  title: "Online Nikah in Pakistan from Canada — IRCC & Legal Guide",
  description:
    "Conduct a Shariah-compliant Online Nikah in Pakistan from Canada—with Wakalat Nama attestation at Pakistani Consulates, NADRA MRC, and IRCC spousal sponsorship notes.",
  path: "/online-nikah/canada",
  keywords: [
    "Online Nikah from Canada",
    "Online Nikah Pakistan Toronto Vancouver Calgary",
    "IRCC spousal sponsorship Pakistani Online Nikah",
    "Pakistan Consulate Toronto Wakalat Nama",
  ],
});

const CANADA_STEPS = [
  {
    step: "01",
    name: "Book a Licensed Pakistani Nikah Khawan",
    text: "Select a verified Online Nikah Khawan on BookMyNikah who coordinates with your family and two adult Muslim witnesses in Pakistan.",
  },
  {
    step: "02",
    name: "Attest Wakalat Nama in Canada",
    text: "Execute a Special Power of Attorney (Wakalat Nama) for your Wakeel in Pakistan via the Pakistan High Commission Ottawa or Consulates in Toronto, Montreal, or Vancouver.",
  },
  {
    step: "03",
    name: "Live Video Nikah (EST/PST to PKT)",
    text: "Schedule your live Google Meet or Zoom ceremony in a morning Canadian slot (8:00 AM–11:00 AM EST) matching evening hours in Pakistan.",
  },
  {
    step: "04",
    name: "NADRA MRC & IRCC Sponsorship Guidance",
    text: "Collect your Union Council NADRA MRC and English translation. Review IRCC physical-presence rules carefully before submitting spousal sponsorship.",
  },
];

const CANADA_FAQS = [
  {
    question: "Does IRCC recognize an Online or Proxy Nikah for Canadian spousal sponsorship?",
    answer:
      "IRCC generally requires both spouses to be physically present at a marriage ceremony (under Section 5(1) of the Immigration and Refugee Protection Regulations) for marriage-based sponsorship, unless an exception applies or the couple later meets/marries in person or qualifies under conjugal/common-law criteria. Many couples use Online Nikah for immediate Shariah/family permissibility and then complete in-person presence before IRCC filing.",
  },
  {
    question: "Where can I attest a Wakalat Nama in Canada?",
    answer:
      "Pakistani Canadians can attest a Wakalat Nama at the High Commission for Pakistan in Ottawa or the Consulates General in Toronto, Vancouver, or Montreal.",
  },
  {
    question: "Is the Online Nikah still 100% valid in Islam and Pakistani law?",
    answer:
      "Yes. Once conducted with mutual consent, Haq Mehr, two physical witnesses in Pakistan, and a Wakalat Nama, it is fully valid under Islamic Shariah and Pakistani MFLO 1961.",
  },
  {
    question: "What is the time difference between Toronto/Vancouver and Pakistan?",
    answer:
      "Pakistan (PKT) is 9–10 hours ahead of Toronto (EST/EDT) and 12–13 hours ahead of Vancouver (PST/PDT), so Canadian morning slots (8:00 AM–11:00 AM) align well with evening ceremonies in Pakistan.",
  },
  {
    question: "Can we get a NADRA MRC in Canada after an Online Nikah in Pakistan?",
    answer:
      "Yes. Your family or Wakeel in Pakistan collects the computerized bilingual NADRA MRC from the Union Council or Cantonment Board within 3 to 7 working days.",
  },
  {
    question: "How can Canadian couples handle IRCC physical-presence rules?",
    answer:
      "Many couples complete an Online Nikah for immediate Islamic/family permissibility and later hold an in-person ceremony or meet in person per licensed Canadian immigration counsel before submitting IRCC sponsorship.",
  },
];

export default function OnlineNikahCanadaPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Online Nikah", path: "/online-nikah" },
      { name: "Canada", path: "/online-nikah/canada" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Online Nikah in Pakistan for Canada Residents",
      serviceType: "Remote Video Online Nikah & Proxy Registration",
      areaServed: ["Canada", "Pakistan"],
      provider: { "@type": "Organization", name: siteConfig.name },
      url: `${siteConfig.url}/online-nikah/canada`,
    },
    buildHowToSchema({
      name: "How to Arrange an Online Nikah in Pakistan from Canada",
      description:
        "Four steps for Pakistani Canadians to complete an Online Nikah with Wakalat Nama and NADRA MRC.",
      steps: CANADA_STEPS.map((s) => ({ name: s.name, text: s.text })),
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: CANADA_FAQS.map((f) => ({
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
            { label: "Canada" },
          ]}
          badge="Canada to Pakistan · EST / MST / PST"
          title="Online Nikah in Pakistan from Canada"
          description="Complete your Shariah-compliant, legally registered Online Nikah in Pakistan from Toronto, Vancouver, Calgary, or Montreal—with Wakalat Nama attestation, NADRA MRC, and IRCC guidance."
          imageSrc="/images/service-online.webp"
          imageAlt="Overseas Pakistani video Nikah call setup for Canada residents"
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
          headingId="canada-nikah-summary"
          eyebrow="Canada Overseas Guide"
          title="Online Nikah & IRCC Notes for Canadian Residents"
          directAnswer="Pakistani Canadians can legally complete an Islamic and Pakistani Online Nikah via Google Meet or Zoom using an attested Wakalat Nama and two witnesses in Pakistan. Because IRCC spousal sponsorship has strict physical-presence rules for proxy marriages, review immigration timing with a licensed Canadian consultant."
          rows={[
            { label: "Time Difference", value: "PKT is +9–10 hrs (Toronto) / +12–13 hrs (Vancouver)" },
            { label: "Proxy Document", value: "Wakalat Nama via Ottawa High Commission / Toronto / Vancouver" },
            { label: "Witnesses", value: "2 adult Muslim witnesses physically present in Pakistan" },
            { label: "IRCC Immigration Note", value: "IRCC generally requires in-person presence for sponsorship" },
          ]}
          regulationNote={{
            lawName: "IRCC Section 5(1) Note",
            title: "Important Canadian Sponsorship Guidance",
            details: [
              "An Online Nikah is 100% valid for Shariah and Pakistani NADRA MRC purposes.",
              "However, IRCC does not typically recognize proxy/telephone/internet marriages where both parties were not physically present for Federal sponsorship—consult an RCIC if filing IRCC.",
            ],
          }}
        />

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Online Nikah Works from Canada
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CANADA_STEPS.map((item) => (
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
              Canada Online Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={CANADA_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
