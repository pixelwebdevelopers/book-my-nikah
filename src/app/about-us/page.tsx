import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileCheck2,
  Globe,
  MapPin,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { ProvincialRulesSection } from "@/components/services/ProvincialRulesSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "About BookMyNikah — Registered Nikah Khawan & Nikah Registration Services",
  description:
    "Learn how BookMyNikah provides Union Council and Cantonment Board registered Nikah Khawan services across Pakistan for Traditional Nikah, Online Nikah, and Court Marriage.",
  path: "/about-us",
  keywords: [
    "About BookMyNikah",
    "Registered Nikah Khawan Pakistan",
    "Nikah Khawan service Pakistan",
    "Shariah compliant Nikah service Pakistan",
  ],
});

const VERIFICATION_STEPS = [
  {
    step: "01",
    title: "License & Registration Check",
    description:
      "We verify each Nikah Khawan's Union Council or Cantonment Board registration credentials before listing their profile.",
  },
  {
    step: "02",
    title: "Identity & Chamber Verification",
    description:
      "CNIC identity, physical office/masjid address, and service coverage areas are confirmed across all six target cities.",
  },
  {
    step: "03",
    title: "Shariah & MFLO 1961 Alignment",
    description:
      "Listed registrars follow Islamic Nikah requirements (mutual consent, Haq Mehr, two adult witnesses) and Muslim Family Laws Ordinance 1961.",
  },
  {
    step: "04",
    title: "Ongoing Family Feedback",
    description:
      "Profiles are reviewed against punctuality, paperwork accuracy, and respectful conduct reported by families.",
  },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Zero Unverified Middlemen",
    description:
      "Families connect directly with licensed Nikah Khawans via Call or WhatsApp with clear expectations and no hidden platform markups.",
  },
  {
    icon: FileCheck2,
    title: "Error-Free Nikah Nama",
    description:
      "Proper entry of all 25 columns—including Haq Mehr and Columns 13–19—prevents costly delays when applying for NADRA MRC or spouse visas.",
  },
  {
    icon: Globe,
    title: "Built for Local & Overseas Families",
    description:
      "Whether your ceremony is at a Lahore home, a Karachi marquee, or over Google Meet from the UK or UAE, the process remains transparent.",
  },
  {
    icon: Scale,
    title: "Provincial Legal Clarity",
    description:
      "Clear guidance tailored to Punjab, Sindh (18+ law), and Islamabad Capital Territory (ICT) registration authorities.",
  },
];

const ABOUT_FAQS = [
  {
    question: "Does BookMyNikah provide Nikah Khawan and registration services directly?",
    answer:
      "Yes. BookMyNikah provides Traditional Nikah, Online Nikah, and Court Marriage services across Pakistan through our Union Council and Cantonment Board registered Nikah Khawans and legal team.",
  },
  {
    question: "Which cities does BookMyNikah currently cover?",
    answer:
      "We actively cover six major cities—Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan—for in-person Traditional Nikah and Court Marriage, plus nationwide and worldwide coverage for Online Nikah.",
  },
  {
    question: "How can a licensed Nikah Khawan join BookMyNikah?",
    answer:
      "Union Council or Cantonment Board licensed Nikah Khawans can reach out through our Contact Support page to submit their registration details for verification.",
  },
  {
    question: "How does BookMyNikah ensure Nikah Nama and NADRA MRC accuracy?",
    answer:
      "We emphasize pre-verifying CNICs, Haq Mehr terms, and Columns 13–19 before the ceremony so Union Council filing and computerized NADRA MRC issuance happen without spelling or clerical delays.",
  },
  {
    question: "Does BookMyNikah support overseas Pakistanis?",
    answer:
      "Yes. Families in the UK, UAE, Saudi Arabia, USA, Canada, and Europe use BookMyNikah to connect with licensed Pakistani registrars for Online Nikah ceremonies with Wakalat Nama guidance.",
  },
  {
    question: "Are all listed Nikah Khawans compliant with Pakistani family law?",
    answer:
      "Yes. Listed registrars operate under Section 5 of the Muslim Family Laws Ordinance (MFLO) 1961 and applicable provincial statutes including Punjab and Sindh 18+ age laws.",
  },
];

export default function AboutUsPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about-us" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About ${siteConfig.name}`,
      url: `${siteConfig.url}/about-us`,
      description:
        "How BookMyNikah verifies licensed Nikah Khawans and simplifies Traditional Nikah, Online Nikah, and Court Marriage across Pakistan.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ABOUT_FAQS.map((f) => ({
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
            { label: "About Us" },
          ]}
          badge="Trusted Across Pakistan"
          title="Making Every Nikah Dignified, Transparent & Legally Sound"
          description="BookMyNikah helps families in Pakistan and abroad find Union Council licensed Nikah Khawans for Traditional Nikah, Online Nikah, and Court Marriage without guesswork."
          imageSrc="/images/about-hero.webp"
          imageAlt="Serene Pakistani mosque courtyard representing BookMyNikah heritage and trust"
          primaryCta={{ label: "Browse Nikah Khawans", href: "/nikah-khawans" }}
          secondaryCta={{ label: "Read Couple Reviews", href: "/reviews" }}
        />

        {/* Mission & Editorial Story */}
        <section className="bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Why We Built BookMyNikah
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Clarity &amp; Trust for One of Life&apos;s Most Sacred Moments
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                Finding a punctual, knowledgeable, and genuinely licensed Nikah
                Khawan in Pakistan has traditionally relied on word-of-mouth
                referrals. Families—especially those coordinating across cities
                or from overseas—often struggled to verify Union Council
                licenses, understand Nikah Nama columns, or confirm NADRA MRC
                eligibility.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                BookMyNikah brings verified Nikah Registrars into one structured
                platform covering Lahore, Karachi, Islamabad, Rawalpindi,
                Faisalabad, and Multan, so couples can review credentials,
                compare services, and connect directly with confidence.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-brand-border pt-6">
                <div>
                  <p className="font-serif text-2xl font-bold text-brand-primary sm:text-3xl">
                    6
                  </p>
                  <p className="mt-1 text-xs text-brand-ink-muted">
                    Major Pakistani Cities
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-brand-primary sm:text-3xl">
                    3
                  </p>
                  <p className="mt-1 text-xs text-brand-ink-muted">
                    Core Nikah Pathways
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-brand-primary sm:text-3xl">
                    4.9/5
                  </p>
                  <p className="mt-1 text-xs text-brand-ink-muted">
                    Average Couple Rating
                  </p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-brand-border bg-brand-surface-warm shadow-sm lg:col-span-6">
              <Image
                src="/images/service-traditional.webp"
                alt="Traditional Pakistani Nikah ceremony architecture"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* 4-Step Verification Standard */}
        <section className="border-t border-brand-border bg-brand-primary py-14 text-brand-ink-on-dark sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-light">
                Our Verification Standard
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
                How We Vet Every Nikah Khawan
              </h2>
              <p className="mt-2 text-sm text-brand-ink-on-dark-muted sm:text-base">
                Every profile listed on BookMyNikah passes a structured four-part
                check for legal authority and ceremony readiness.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VERIFICATION_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-brand-primary-hover bg-brand-primary-deep/65 p-6"
                >
                  <span className="font-serif text-2xl font-bold text-brand-accent-light">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-on-dark-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                What Sets Us Apart
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Built Around Shariah Integrity &amp; Legal Accuracy
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Provincial Rules Section */}
        <ProvincialRulesSection />

        {/* City Coverage & Next Step CTA */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-brand-border bg-brand-surface-warm p-6 sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
                    <Users className="h-4 w-4" />
                    <span>Serving Families Across Pakistan &amp; Abroad</span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                    Ready to Book a Registered Nikah Khawan?
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "Lahore",
                      "Karachi",
                      "Islamabad",
                      "Rawalpindi",
                      "Faisalabad",
                      "Multan",
                    ].map((city) => (
                      <Link
                        key={city}
                        href={`/traditional-nikah/${city.toLowerCase()}`}
                        className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-surface px-3 py-1 text-xs font-medium text-brand-ink transition-colors hover:border-brand-accent"
                      >
                        <MapPin className="h-3 w-3 text-brand-accent-ink" />
                        {city}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/nikah-khawans"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-primary-hover"
                  >
                    <span>View Nikah Khawans</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact-support"
                    className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface px-6 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <Award className="h-4 w-4 text-brand-accent-ink" />
                    <span>Contact Support</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              About BookMyNikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={ABOUT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
