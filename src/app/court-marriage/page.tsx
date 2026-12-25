import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Scale,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { getProvidersByService } from "@/lib/services-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Court Marriage in Pakistan — Same-Day Legal Registration & Nikah Nama",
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
];

async function CourtProvidersSection() {
  const providers = await getProvidersByService("COURT_MARRIAGE");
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
        {/* Warm Sand Authoritative Legal Hero */}
        <section className="border-b border-brand-border bg-brand-surface-warm py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs text-brand-ink-muted">
              <Link href="/" className="hover:text-brand-primary">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="font-medium text-brand-ink">Court Marriage</span>
            </nav>

            <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-3.5 py-1 text-xs font-semibold text-brand-accent-light">
                  <Scale className="h-3.5 w-3.5" />
                  <span>MFLO 1961 Compliant · Same-Day Registration</span>
                </span>

                <h1 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-5xl">
                  Court Marriage Services in Pakistan
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-ink-secondary sm:text-lg">
                  Arrange a legally valid, private Court Marriage with a
                  licensed Nikah Registrar in Lahore, Karachi, Islamabad,
                  Rawalpindi, Faisalabad, or Multan—complete with official
                  Nikah Nama registration.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#court-registrars"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-accent-hover"
                  >
                    <span>Find Court Marriage Registrars</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#court-documents"
                    className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-6 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>Required Documents</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-brand-border-strong bg-brand-surface shadow-md">
                  <Image
                    src="/images/service-court.jpg"
                    alt="Judge gavel and marriage register representing legal Court Marriage in Pakistan"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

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
