import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Home,
  Landmark,
  ShieldCheck,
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
  title: "Traditional Nikah Services & Licensed Nikah Khwans in Pakistan",
  description:
    "Book a verified, Union Council registered Nikah Khwan for an in-person Traditional Nikah at your home, masjid, or shadi hall across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
  path: "/traditional-nikah",
  keywords: [
    "Traditional Nikah Pakistan",
    "Nikah Khwan for home Nikah",
    "Mosque Nikah service",
    "Shadi hall Nikah Khwan",
    "Registered Nikah Registrar Lahore Karachi Islamabad",
  ],
});

const VENUE_FORMATS = [
  {
    icon: Home,
    title: "Home Nikah Ceremonies",
    description:
      "Intimate family gatherings at home with punctual arrival, calm guidance for elders, and unhurried Nikah Nama signing.",
  },
  {
    icon: Landmark,
    title: "Masjid Nikah Ceremonies",
    description:
      "Sunnah-style mosque Nikah arranged with proper Khutbah, witness verification, and immediate register documentation.",
  },
  {
    icon: Building2,
    title: "Shadi Hall & Marquee Events",
    description:
      "Experienced scholars comfortable with stage audio, bilingual Urdu/English khutbahs, and tight banquet timelines.",
  },
];

const CEREMONY_STEPS = [
  {
    step: "01",
    title: "Select Your City & Registrar",
    detail:
      "Browse verified Nikah Khwans in your city and connect directly via Call or WhatsApp to lock your ceremony date and time.",
  },
  {
    step: "02",
    title: "Pre-Verify CNICs & Haq Mehr",
    detail:
      "Share CNIC copies of the bride, groom, and two adult witnesses beforehand so the Nikah Nama columns are prepared accurately.",
  },
  {
    step: "03",
    title: "Khutbah & Ijab-o-Qubool",
    detail:
      "Your Nikah Khwan conducts the ceremony in Urdu, Arabic, or English, confirms mutual consent, and completes signatures.",
  },
  {
    step: "04",
    title: "Union Council Registration",
    detail:
      "The signed Nikah Nama is entered into the official Union Council register so you can collect your computerized NADRA MRC.",
  },
];

const CHECKLIST = [
  "Original valid CNICs (or NICOPs) of both bride and groom (18+ years).",
  "Original valid CNICs of two adult, sane Muslim witnesses attending the ceremony.",
  "Agreed Haq Mehr amount and any special Nikah Nama conditions (Columns 13–19).",
  "Passport-sized photographs (where required by your local Union Council).",
  "Official Divorce Certificate or Death Certificate if either partner was previously married.",
];

const FAQS = [
  {
    question: "Where can a Traditional Nikah be conducted in Pakistan?",
    answer:
      "A Traditional Nikah can be conducted at your home, a local masjid, or a wedding marquee / shadi hall. Licensed Nikah Khwans on Book My Nikah travel to your chosen venue across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
  },
  {
    question: "Can the Nikah Khutbah be delivered in English and Urdu?",
    answer:
      "Yes. Many verified Nikah Khwans listed on Book My Nikah are fluent in Urdu, English, Arabic, and regional languages and can explain the Nikah sermon and vows in English for guests.",
  },
  {
    question: "How is the Nikah Nama registered after a Traditional Nikah?",
    answer:
      "Under Section 5 of the Muslim Family Laws Ordinance 1961, the licensed Nikah Registrar enters your signed Nikah Nama into the official Union Council register, enabling you to obtain your NADRA Marriage Registration Certificate (MRC).",
  },
  {
    question: "How early should we book a Nikah Khwan for a weekend event?",
    answer:
      "For Friday, Saturday, or Sunday ceremonies—especially during peak wedding months—we recommend booking at least 1 to 2 weeks in advance.",
  },
];

async function TraditionalProvidersSection() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
    />
  );
}

export default function TraditionalNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Traditional Nikah Services in Pakistan",
      serviceType: "Traditional In-Person Nikah Ceremony",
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
        "Licensed, Union Council registered Nikah Khwans for Traditional Nikah ceremonies at homes, masjids, and wedding halls across Pakistan.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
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
        {/* Editorial Split Hero */}
        <section className="border-b border-brand-border bg-brand-bg py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs text-brand-ink-muted">
              <Link href="/" className="hover:text-brand-primary">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="font-medium text-brand-ink">
                Traditional Nikah
              </span>
            </nav>

            <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent-soft px-3.5 py-1 text-xs font-semibold text-brand-accent-ink">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>In-Person Ceremony &amp; Union Council Registration</span>
                </span>

                <h1 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-5xl">
                  Traditional Nikah Services Across Pakistan
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-ink-secondary sm:text-lg">
                  Book a verified, Union Council licensed Nikah Khwan for your
                  home, masjid, or shadi hall ceremony in Lahore, Karachi,
                  Islamabad, Rawalpindi, Faisalabad, and Multan.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#available-nikah-khwans"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-primary-hover"
                  >
                    <span>Browse Traditional Nikah Khwans</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#documents-checklist"
                    className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-6 py-3 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-accent"
                  >
                    <span>View Document Checklist</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-brand-border-strong bg-brand-surface-warm shadow-md">
                  <Image
                    src="/images/service-traditional.jpg"
                    alt="Traditional Pakistani mosque courtyard for in-person Nikah ceremony"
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

        {/* Venue Formats */}
        <section className="bg-brand-surface py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Every Traditional Venue, One Seamless Process
              </h2>
              <p className="mt-2 text-sm text-brand-ink-secondary sm:text-base">
                Whether your family prefers an intimate home Nikah or a grand
                banquet gathering, our listed registrars arrive prepared.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {VENUE_FORMATS.map((v) => {
                const Icon = v.icon;
                return (
                  <article
                    key={v.title}
                    className="rounded-2xl border border-brand-border bg-brand-bg p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-brand-accent-light">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                      {v.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live Verified Traditional Nikah Khwans */}
        <section
          id="available-nikah-khwans"
          className="border-t border-brand-border bg-brand-bg py-14 lg:py-18"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Verified Traditional Nikah Khwans
              </h2>
              <p className="mt-2 text-sm text-brand-ink-secondary">
                Filter by city and connect directly via Call or WhatsApp.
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
              <TraditionalProvidersSection />
            </Suspense>
          </div>
        </section>

        {/* 4-Step Ceremony & Registration Timeline */}
        <section className="border-t border-brand-border bg-brand-primary py-14 text-brand-ink-on-dark lg:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
              From Booking to NADRA Registration
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CEREMONY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-brand-primary-hover bg-brand-primary-deep/60 p-6"
                >
                  <span className="font-serif text-2xl font-bold text-brand-accent-light">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-on-dark-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Required Documents Checklist */}
        <section
          id="documents-checklist"
          className="border-t border-brand-border bg-brand-surface-warm py-14 lg:py-16"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-brand-border bg-brand-surface p-6 shadow-xs sm:p-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent-soft text-brand-accent-ink">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-brand-ink">
                  Documents Required for Traditional Nikah
                </h2>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-brand-ink-secondary sm:text-base">
                {CHECKLIST.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-brand-border bg-brand-surface py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Traditional Nikah FAQs
              </h2>
            </div>
            <div className="mt-8">
              <FaqAccordion items={FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
              <Link
                href="/online-nikah"
                className="text-brand-accent-ink hover:text-brand-primary"
              >
                Explore Online Nikah &rarr;
              </Link>
              <span className="text-brand-border-strong">|</span>
              <Link
                href="/court-marriage"
                className="text-brand-accent-ink hover:text-brand-primary"
              >
                Explore Court Marriage &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
