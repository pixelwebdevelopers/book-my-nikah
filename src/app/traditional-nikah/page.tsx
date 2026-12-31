import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  FileCheck2,
  Home,
  Landmark,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { getProvidersByService } from "@/lib/services-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";
import { ServiceCityCards } from "@/components/services/ServiceCityCards";
import { ProvincialRulesSection } from "@/components/services/ProvincialRulesSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Traditional Nikah Khawan Service in Pakistan",
  description:
    "Book our registered Nikah Khawan service for an in-person Traditional Nikah at your home, masjid, or shadi hall across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
  path: "/traditional-nikah",
  keywords: [
    "Traditional Nikah Pakistan",
    "Nikah Khawan & Qazi in Pakistan",
    "Nikah Khawan for home Nikah",
    "Mosque Nikah service",
    "Shadi hall Nikah Khawan",
    "Registered Nikah Registrar Lahore Karachi Islamabad",
  ],
});

const TRADITIONAL_CITIES = [
  {
    city: "Lahore",
    href: "/traditional-nikah/lahore",
    image: "/images/city-lahore.webp",
    imageAlt: "Badshahi Mosque in Lahore representing Nikah Khawans in Lahore",
    tagline: "Nikah Khawan in Lahore",
    areas:
      "Serving DHA, Gulberg, Model Town, Johar Town, Cantt, and Bahria Town with MCL & LCB registration.",
    ctaLabel: "Explore Lahore Nikah Khawans",
  },
  {
    city: "Karachi",
    href: "/traditional-nikah/karachi",
    image: "/images/city-karachi.webp",
    imageAlt: "Mazar-e-Quaid in Karachi representing Nikah Khawans in Karachi",
    tagline: "Nikah Khawan in Karachi",
    areas:
      "Covering DHA, Clifton, PECHS, Gulshan, and North Nazimabad with TMC & CBC registration.",
    ctaLabel: "Explore Karachi Nikah Khawans",
  },
  {
    city: "Islamabad",
    href: "/traditional-nikah/islamabad",
    image: "/images/city-islamabad.webp",
    imageAlt: "Faisal Mosque in Islamabad representing Nikah Khawans in Islamabad",
    tagline: "Nikah Khawan in Islamabad",
    areas:
      "Serving F-6, F-7, F-8, F-10, E-11, DHA, and Bahria Enclave with ICT & MoFA-ready paperwork.",
    ctaLabel: "Explore Islamabad Nikah Khawans",
  },
  {
    city: "Rawalpindi",
    href: "/traditional-nikah/rawalpindi",
    image: "/images/city-rawalpindi.webp",
    imageAlt: "Historic architecture in Rawalpindi representing Nikah Khawans in Rawalpindi",
    tagline: "Nikah Khawan in Rawalpindi",
    areas:
      "Covering Bahria Town, DHA, Chaklala Scheme III, Saddar, and Satellite Town with RCB & MCR registration.",
    ctaLabel: "Explore Rawalpindi Nikah Khawans",
  },
  {
    city: "Faisalabad",
    href: "/traditional-nikah/faisalabad",
    image: "/images/city-faisalabad.webp",
    imageAlt: "Clock Tower in Faisalabad representing Nikah Khawans in Faisalabad",
    tagline: "Nikah Khawan in Faisalabad",
    areas:
      "Serving D Ground, Peoples Colony, Madina Town, Civil Lines, and Canal Road with Union Council registration.",
    ctaLabel: "Explore Faisalabad Nikah Khawans",
  },
  {
    city: "Multan",
    href: "/traditional-nikah/multan",
    image: "/images/city-multan.webp",
    imageAlt: "Tomb of Shah Rukn-e-Alam in Multan representing Nikah Khawans in Multan",
    tagline: "Nikah Khawan in Multan",
    areas:
      "Covering Multan Cantt, Gulgasht, Bosan Road, Model Town, and DHA Multan with MCB & UC registration.",
    ctaLabel: "Explore Multan Nikah Khawans",
  },
];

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
      "Browse verified Nikah Khawans in your city and connect directly via Call or WhatsApp to lock your ceremony date and time.",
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
      "Your Nikah Khawan conducts the ceremony in Urdu, Arabic, or English, confirms mutual consent, and completes signatures.",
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
      "A Traditional Nikah can be conducted at your home, a local masjid, or a wedding marquee / shadi hall. Licensed Nikah Khawans on Book My Nikah travel to your chosen venue across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.",
  },
  {
    question: "Can the Nikah Khutbah be delivered in English and Urdu?",
    answer:
      "Yes. Many verified Nikah Khawans listed on Book My Nikah are fluent in Urdu, English, Arabic, and regional languages and can explain the Nikah sermon and vows in English for guests.",
  },
  {
    question: "How is the Nikah Nama registered after a Traditional Nikah?",
    answer:
      "Under Section 5 of the Muslim Family Laws Ordinance 1961, the licensed Nikah Registrar enters your signed Nikah Nama into the official Union Council register, enabling you to obtain your NADRA Marriage Registration Certificate (MRC).",
  },
  {
    question: "How early should we book a Nikah Khawan for a weekend event?",
    answer:
      "For Friday, Saturday, or Sunday ceremonies—especially during peak wedding months—we recommend booking at least 1 to 2 weeks in advance.",
  },
  {
    question: "Can the bride and groom review Nikah Nama Columns 13–19 before signing?",
    answer:
      "Yes. Both families should review Haq Mehr (Columns 13–16), special conditions (Column 17), and delegated divorce rights (Column 18) with the Nikah Khawan 24–48 hours before the ceremony.",
  },
  {
    question: "What happens if a Traditional Nikah is held at a masjid or marquee outside our home ward?",
    answer:
      "Your Nikah Khawan registers the marriage in the Union Council or Cantonment Board ward where the ceremony takes place, or guides you on the exact ward office for your NADRA MRC.",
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
        "Licensed, Union Council registered Nikah Khawans for Traditional Nikah ceremonies at homes, masjids, and wedding halls across Pakistan.",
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
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Traditional Nikah" },
          ]}
          badge="In-Person Ceremony & Union Council Registration"
          title="Nikah Khawan &amp; Qazi Service in Pakistan"
          description="Book a verified, Union Council licensed Nikah Khawan for your home, masjid, or shadi hall ceremony in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan."
          imageSrc="/images/service-traditional.webp"
          imageAlt="Traditional Pakistani mosque courtyard for in-person Nikah ceremony"
          primaryCta={{
            label: "Browse Traditional Nikah Khawans",
            href: "#available-nikah-khwans",
          }}
          secondaryCta={{
            label: "View Document Checklist",
            href: "#documents-checklist",
          }}
        />

        {/* City Selector Cards (Slider on Mobile, 3-Column Grid on Desktop) */}
        <ServiceCityCards
          headingId="traditional-cities-heading"
          eyebrow="City-Specific Services"
          title="Book a Nikah Khawan by City"
          subtitle="Select your city for local venue coverage, Union Council / Cantonment registration guidance, and registered Nikah Khawan services."
          cities={TRADITIONAL_CITIES}
        />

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

        {/* Live Verified Traditional Nikah Khawans */}
        <section
          id="available-nikah-khwans"
          className="border-t border-brand-border bg-brand-bg py-14 lg:py-18"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Verified Traditional Nikah Khawans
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

        {/* Provincial Marriage Rules */}
        <ProvincialRulesSection />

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
                href="/resources/sunnah-of-masjid-nikah-etiquette"
                className="text-brand-primary hover:text-brand-accent-ink"
              >
                Sunnah of Masjid Nikah &rarr;
              </Link>
              <span className="text-brand-border-strong">|</span>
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
