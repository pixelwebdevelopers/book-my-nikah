import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Scale,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { getCourtMarriageProvidersWithCityFallback } from "@/lib/services-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";
import { ServiceCityCards } from "@/components/services/ServiceCityCards";
import { ProvincialRulesSection } from "@/components/services/ProvincialRulesSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Court Marriage in Pakistan — Procedure, Fees & Nikah",
  description:
    "Connect with verified Nikah Registrars for fast, legal, private Court Marriage in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan under MFLO 1961.",
  path: "/court-marriage",
  keywords: [
    "Court Marriage in Pakistan",
    "Court Marriage Lahore Karachi Islamabad",
    "Court Marriage documents Pakistan",
    "Same day Nikah registration",
    "Legal Nikah Registrar Pakistan",
  ],
});

const COURT_CITIES = [
  {
    city: "Lahore",
    href: "/court-marriage/lahore",
    image: "/images/city-lahore.webp",
    imageAlt: "Badshahi Mosque in Lahore representing Court Marriage in Lahore",
    tagline: "Court Marriage in Lahore",
    areas:
      "Same-day legal chambers near Aiwan-e-Adl, Gulberg, Model Town, Cantt, and DHA with MCL / LCB registration.",
    ctaLabel: "Explore Court Marriage in Lahore",
  },
  {
    city: "Karachi",
    href: "/court-marriage/karachi",
    image: "/images/city-karachi.webp",
    imageAlt: "Mazar-e-Quaid in Karachi representing Court Marriage in Karachi",
    tagline: "Court Marriage in Karachi",
    areas:
      "Private 18+ Sindh-compliant registration in Clifton, DHA, Saddar, and Shahrah-e-Faisal with TMC / CBC entry.",
    ctaLabel: "Explore Court Marriage in Karachi",
  },
  {
    city: "Islamabad",
    href: "/court-marriage/islamabad",
    image: "/images/city-islamabad.webp",
    imageAlt: "Faisal Mosque in Islamabad representing Court Marriage in Islamabad",
    tagline: "Court Marriage in Islamabad",
    areas:
      "Discreet chambers in F-8 Markaz, Blue Area, and G-10 with ICT registration and MoFA-ready documentation.",
    ctaLabel: "Explore Court Marriage in Islamabad",
  },
  {
    city: "Rawalpindi",
    href: "/court-marriage/rawalpindi",
    image: "/images/city-rawalpindi.webp",
    imageAlt: "Historic architecture in Rawalpindi representing Court Marriage in Rawalpindi",
    tagline: "Court Marriage in Rawalpindi",
    areas:
      "Fast chambers near Katcheri Chowk, Saddar, Chaklala, and Bahria Town with RCB / MCR registration.",
    ctaLabel: "Explore Court Marriage in Rawalpindi",
  },
  {
    city: "Faisalabad",
    href: "/court-marriage/faisalabad",
    image: "/images/city-faisalabad.webp",
    imageAlt: "Clock Tower in Faisalabad representing Court Marriage in Faisalabad",
    tagline: "Court Marriage in Faisalabad",
    areas:
      "Private legal offices near Civil Lines, District Courts, D Ground, and Madina Town with UC registration.",
    ctaLabel: "Explore Court Marriage in Faisalabad",
  },
  {
    city: "Multan",
    href: "/court-marriage/multan",
    image: "/images/city-multan.webp",
    imageAlt: "Tomb of Shah Rukn-e-Alam in Multan representing Court Marriage in Multan",
    tagline: "Court Marriage in Multan",
    areas:
      "Discreet chambers near Katcheri Road, Multan Cantt, and Gulgasht with MCB / UC registration.",
    ctaLabel: "Explore Court Marriage in Multan",
  },
];

const LEGAL_PILLARS = [
  {
    icon: Scale,
    title: "18+ Adult Free Consent",
    description:
      "Under Pakistani family law, an adult, sound-minded woman and man (18+) can contract marriage with free consent.",
  },
  {
    icon: Clock,
    title: "Same-Day Documentation",
    description:
      "Unlike a lengthy court trial, a court marriage takes place in a licensed Nikah Registrar's office or advocate chambers the same day.",
  },
  {
    icon: FileText,
    title: "Official Nikah Nama & MRC",
    description:
      "Recorded directly into government Union Council registers for issuing your computerized NADRA Marriage Registration Certificate.",
  },
  {
    icon: Lock,
    title: "Discreet & Privacy-Focused",
    description:
      "Conducted privately in a professional office setting with verified witnesses and clear legal paperwork.",
  },
];

const COURT_FAQS = [
  {
    question: "Does a Court Marriage happen inside a courtroom?",
    answer:
      "No. Despite the name, a Court Marriage in Pakistan takes place in a government-licensed Nikah Registrar's office or family advocate's chambers, where the Nikah Nama is signed and registered immediately.",
  },
  {
    question: "How long does Court Marriage registration take?",
    answer:
      "Once your CNICs and witness details are verified, the Nikah ceremony and official register entry are typically completed within 1 to 2 hours on the same day.",
  },
  {
    question: "What is the minimum age for Court Marriage in Pakistan?",
    answer:
      "As per applicable provincial laws in Pakistan, both the bride and groom must generally be at least 18 years old with valid original CNICs.",
  },
  {
    question: "Are two witnesses mandatory for Court Marriage?",
    answer:
      "Yes. At least two adult, sane Muslim witnesses must be physically present with their original CNICs to witness the marriage and sign the Nikah register.",
  },
  {
    question: "Is parental consent or a Wali required for an adult woman's Court Marriage?",
    answer:
      "Under Pakistani law, an adult, sound-minded Muslim woman (18+) can contract a valid marriage with her own free consent without requiring a Wali's signature, supported by an Affidavit of Free Will and two adult witnesses.",
  },
  {
    question: "Can Court Marriage documents be used for NADRA MRC and foreign spouse visas?",
    answer:
      "Yes. A Court Marriage produces the exact same official Form II Urdu Nikah Nama as a Traditional Nikah, which is registered in the Union Council for your computerized NADRA MRC and MoFA attestation.",
  },
];

async function CourtProvidersSection() {
  const providers = await getCourtMarriageProvidersWithCityFallback();
  return (
    <ServiceProvidersList providers={providers} serviceType="COURT_MARRIAGE" />
  );
}

export default function CourtMarriagePage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Court Marriage", path: "/court-marriage" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Court Marriage Services in Pakistan",
      serviceType: "Civil & Legal Court Marriage Registration",
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      areaServed: [
        "Lahore",
        "Karachi",
        "Islamabad",
        "Rawalpindi",
        "Faisalabad",
        "Multan",
      ],
      description:
        "Fast, legally compliant Court Marriage registration with licensed Nikah Registrars and NADRA-ready Nikah Nama across Pakistan.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: COURT_FAQS.map((f) => ({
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
            { label: "Court Marriage" },
          ]}
          badge="MFLO 1961 Compliant · Same-Day Registration"
          title="Court Marriage in Pakistan"
          description="Arrange a legally valid, private Court Marriage with a licensed Nikah Registrar in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, or Multan—complete with official Nikah Nama registration."
          imageSrc="/images/service-court.webp"
          imageAlt="Judge gavel and marriage register representing legal Court Marriage in Pakistan"
          primaryCta={{
            label: "Find Court Marriage Registrars",
            href: "#court-registrars",
          }}
          secondaryCta={{
            label: "Required Documents",
            href: "#court-documents",
          }}
        />

        {/* City Selector Cards (Slider on Mobile, 3-Column Grid on Desktop) */}
        <ServiceCityCards
          headingId="court-cities-heading"
          eyebrow="City-Specific Legal Chambers"
          title="Court Marriage by City"
          subtitle="Select your city for local registrar chamber locations, provincial age & documentation rules, and verified legal registrars."
          cities={COURT_CITIES}
        />

        {/* Legal Clarity Grid */}
        <section className="bg-brand-surface py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                How Court Marriage Works Under Pakistani Law
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LEGAL_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-brand-border bg-brand-bg p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live Court Marriage Providers */}
        <section
          id="court-registrars"
          className="border-t border-brand-border bg-brand-bg py-14 lg:py-18"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Verified Court Marriage Registrars
              </h2>
              <p className="mt-2 text-sm text-brand-ink-secondary">
                Select your city and contact a verified Nikah Registrar
                directly.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-72 animate-pulse rounded-2xl border border-brand-border bg-brand-surface"
                    />
                  ))}
                </div>
              }
            >
              <CourtProvidersSection />
            </Suspense>
          </div>
        </section>

        {/* Standard vs Special Cases Documents */}
        <section
          id="court-documents"
          className="border-t border-brand-border bg-brand-surface-warm py-14 lg:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-brand-border bg-brand-surface p-6 sm:p-8">
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Standard Documents (First Marriage)
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-brand-ink-secondary">
                  {[
                    "Original valid CNICs of bride and groom (age 18+).",
                    "2–4 passport-sized photographs of both partners.",
                    "Original CNICs of two adult Muslim witnesses.",
                    "Agreed Haq Mehr details and free-will affidavit (where required).",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-brand-border bg-brand-surface p-6 sm:p-8">
                <h2 className="font-serif text-xl font-bold text-brand-ink">
                  Additional Documents (Special Cases)
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-brand-ink-secondary">
                  {[
                    "Divorced applicants: Official Union Council Talaq-nama / Divorce Certificate.",
                    "Widowed applicants: Official Death Certificate of former spouse.",
                    "Second marriage (polygamy): Prior written Arbitration Council permission (Section 6, MFLO 1961).",
                    "Foreign nationals: Valid passport, visa, and embassy NOC where applicable.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Provincial Marriage Rules */}
        <ProvincialRulesSection />

        {/* FAQ */}
        <section className="border-t border-brand-border bg-brand-surface py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Court Marriage FAQs
              </h2>
            </div>
            <div className="mt-8">
              <FaqAccordion items={COURT_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
              <Link
                href="/traditional-nikah"
                className="text-brand-accent-ink hover:text-brand-primary"
              >
                Explore Traditional Nikah &rarr;
              </Link>
              <span className="text-brand-border-strong">|</span>
              <Link
                href="/online-nikah"
                className="text-brand-accent-ink hover:text-brand-primary"
              >
                Explore Online Nikah &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
