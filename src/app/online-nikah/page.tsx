import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Plane,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { getProvidersByService } from "@/lib/services-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";
import { ProvincialRulesSection } from "@/components/services/ProvincialRulesSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Online Nikah in Pakistan — Video Nikah & NADRA Registration",
  description:
    "Conduct a Shariah-compliant, legally registered Online Nikah in Pakistan via Google Meet or Zoom with a licensed Nikah Khawan, Wakeel proxy, and NADRA-ready Nikah Nama.",
  path: "/online-nikah",
  keywords: [
    "Online Nikah Pakistan",
    "Online Nikah for overseas Pakistanis",
    "Zoom Nikah Khawan",
    "Google Meet Nikah ceremony",
    "Legal Online Nikah registration NADRA",
  ],
});

const OVERSEAS_GUIDES = [
  {
    region: "United Kingdom",
    href: "/online-nikah/uk",
    detail: "London, Birmingham, Manchester · UKVI & Pakistan High Commission Wakalat Nama",
  },
  {
    region: "UAE (Dubai & Abu Dhabi)",
    href: "/online-nikah/uae",
    detail: "1-hr time gap · MoFA Pakistan, UAE Embassy & MOFAIC family visa flow",
  },
  {
    region: "Saudi Arabia",
    href: "/online-nikah/saudi-arabia",
    detail: "Riyadh, Jeddah, Dammam · Iqama visa attestation & Embassy Wakalat Nama",
  },
  {
    region: "United States",
    href: "/online-nikah/usa",
    detail: "USCIS Form I-130 · Post-Nikah meeting rule & US Consulate attestation",
  },
  {
    region: "Canada",
    href: "/online-nikah/canada",
    detail: "Toronto, Vancouver, Calgary · IRCC sponsorship & Consulate Wakalat Nama",
  },
  {
    region: "Wakalat Nama (Proxy) Guide",
    href: "/resources/wakalat-nama-online-nikah-pakistan",
    detail: "How overseas brides & grooms appoint a trusted Wakeel in Pakistan",
  },
];

const USE_CASES = [
  {
    icon: Globe,
    title: "Overseas Pakistanis",
    description:
      "Ideal when one or both partners live in the UK, UAE, Saudi Arabia, USA, Canada, or Europe and cannot travel immediately.",
  },
  {
    icon: Plane,
    title: "Spouse Visa & Immigration",
    description:
      "Properly registered Urdu Nikah Nama and Union Council record ready for NADRA Marriage Registration Certificate (MRC) and embassy filing.",
  },
  {
    icon: UserCheck,
    title: "Inter-City Families",
    description:
      "Connect relatives across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan in one live video session.",
  },
];

const ONLINE_FAQS = [
  {
    question: "Is an Online Nikah valid under Islam and Pakistani law?",
    answer:
      "Yes. Under Islamic Shariah and Pakistani law, an Online Nikah is valid when conducted with mutual consent, agreed Haq Mehr, two adult sane Muslim witnesses physically present with the licensed Nikah Khawan, and proper Wakeel (proxy) authorization for any remote partner.",
  },
  {
    question: "How do witnesses work in an Online Nikah?",
    answer:
      "At least two adult Muslim witnesses must be physically present at the location where the licensed Nikah Khawan / Registrar sits in Pakistan so they can hear the proceedings and sign the official Nikah Nama.",
  },
  {
    question: "What is a Wakeel / Wakalat Nama in Online Nikah?",
    answer:
      "When the bride or groom is abroad, they authorize a trusted representative (Wakeel) in Pakistan through a Special Power of Attorney (Wakalat Nama) to sign the Nikah register on their behalf during the live video ceremony.",
  },
  {
    question: "Which video platforms can we use?",
    answer:
      "Our listed Nikah Khawans conduct ceremonies over Google Meet, Zoom, or WhatsApp Video depending on your family's preference and internet stability.",
  },
  {
    question: "How do we get the NADRA Marriage Certificate after an Online Nikah?",
    answer:
      "Once the Nikah Khawan completes the live ceremony and signs the Nikah Nama with the Wakeel and two witnesses in Pakistan, the record is entered into the Union Council register so your family can collect the computerized NADRA MRC.",
  },
  {
    question: "Can both the bride and groom be abroad during an Online Nikah?",
    answer:
      "Yes. If both partners are outside Pakistan, each partner appoints their own separate Wakeel in Pakistan via an Embassy-attested Wakalat Nama while two adult Muslim witnesses sit physically with the Nikah Khawan.",
  },
];

async function OnlineProvidersSection() {
  const providers = await getProvidersByService("ONLINE_NIKAH");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="ONLINE_NIKAH"
      hideCityFilter
      locationOverride="Online"
    />
  );
}

export default function OnlineNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Online Nikah", path: "/online-nikah" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Online Nikah Services in Pakistan",
      serviceType: "Remote Video Online Nikah & Proxy Registration",
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      areaServed: "Worldwide / Pakistan",
      description:
        "Shariah-compliant Online Nikah ceremonies conducted via Google Meet or Zoom by licensed Pakistani Nikah Registrars with Union Council & NADRA registration.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ONLINE_FAQS.map((f) => ({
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
            { label: "Online Nikah" },
          ]}
          badge="Google Meet · Zoom · WhatsApp Video"
          title="Online Nikah in Pakistan"
          description="Complete your Nikah from anywhere in the world with a licensed Pakistani Nikah Registrar, live video ceremony, Wakeel authorization, and official Union Council registration."
          imageSrc="/images/service-online.webp"
          imageAlt="Laptop showing an Online Nikah video ceremony with a Pakistani Nikah Khawan"
          primaryCta={{
            label: "Choose an Online Nikah Khawan",
            href: "#online-registrars",
          }}
          secondaryCta={{
            label: "How Wakeel & Witnesses Work",
            href: "#wakeel-process",
          }}
        />

        {/* Built For Section */}
        <section className="bg-brand-surface py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Who Online Nikah Is Built For
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {USE_CASES.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-brand-border bg-brand-bg p-6"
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
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Wakeel & Legal Verification Breakdown */}
        <section
          id="wakeel-process"
          className="border-t border-brand-border bg-brand-surface-warm py-14 lg:py-18"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-brand-border bg-brand-surface p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-bold text-brand-ink">
                  How Remote Proxy (Wakeel) &amp; Witnesses Work
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary">
                  Under Pakistani family law, a marriage contracted remotely is
                  recorded legally through a licensed Nikah Registrar sitting
                  with two adult witnesses in Pakistan.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-brand-ink-secondary">
                  {[
                    "Remote partner appoints a trusted Wakeel (proxy) via Special Power of Attorney / Wakalat Nama.",
                    "Two adult Muslim witnesses attend physically at the Nikah Khawan's office or family home in Pakistan.",
                    "Nikah Khawan verifies identities live on video, confirms Haq Mehr, and completes Ijab-o-Qubool.",
                    "Official Nikah Nama is registered with the Union Council for NADRA MRC & embassy attestation.",
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-whatsapp" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-brand-border bg-brand-surface p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-brand-accent" />
                  <h2 className="font-serif text-2xl font-bold text-brand-ink">
                    Documents Needed Before Your Call
                  </h2>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-brand-ink-secondary">
                  {[
                    "Valid CNIC, NICOP, or Passport copies of both bride and groom.",
                    "CNIC copies of the two adult witnesses present in Pakistan.",
                    "Wakalat Nama (Special Power of Attorney) if either partner is outside Pakistan.",
                    "Passport-sized photos and agreed Haq Mehr details.",
                    "Divorce or Death Certificate if either partner was previously married.",
                  ].map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-brand-border pt-4">
                  <Link
                    href="/resources/complete-guide-to-online-nikah-in-pakistan"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent-ink hover:text-brand-primary"
                  >
                    <span>Read Full Online Nikah Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overseas Country Guides (Tier 3 Interlinking) */}
        <section
          aria-labelledby="overseas-guides-heading"
          className="border-t border-brand-border bg-brand-bg py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Overseas Pakistani Guides
              </span>
              <h2
                id="overseas-guides-heading"
                className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl"
              >
                Online Nikah by Country &amp; Wakalat Nama
              </h2>
              <p className="mt-2 text-sm text-brand-ink-secondary sm:text-base">
                Explore country-specific timezone coordination, Embassy Wakalat
                Nama attestation, and spouse visa guidance.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OVERSEAS_GUIDES.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-surface p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-md"
                >
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-ink group-hover:text-brand-primary">
                      {guide.region}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-brand-ink-secondary sm:text-sm">
                      {guide.detail}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink group-hover:text-brand-primary">
                    <span>Read Country Guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Provincial Marriage Rules */}
        <ProvincialRulesSection />

        {/* Live Online Nikah Providers */}
        <section
          id="online-registrars"
          className="border-t border-brand-border bg-brand-bg py-14 lg:py-18"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Verified Online Nikah Khawans
              </h2>
              <p className="mt-2 text-sm text-brand-ink-secondary">
                Connect directly with a verified Online Nikah Khawan for your
                live video ceremony and legal registration.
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
              <OnlineProvidersSection />
            </Suspense>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-brand-border bg-brand-surface py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                Online Nikah FAQs
              </h2>
            </div>
            <div className="mt-8">
              <FaqAccordion items={ONLINE_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
              <Link
                href="/resources/is-online-nikah-valid-in-islam"
                className="text-brand-primary hover:text-brand-accent-ink"
              >
                Is Online Nikah Valid in Islam? &rarr;
              </Link>
              <span className="text-brand-border-strong">|</span>
              <Link
                href="/resources/how-online-nikah-works-step-by-step"
                className="text-brand-primary hover:text-brand-accent-ink"
              >
                How Online Nikah Works Step-by-Step &rarr;
              </Link>
              <span className="text-brand-border-strong">|</span>
              <Link
                href="/traditional-nikah"
                className="text-brand-accent-ink hover:text-brand-primary"
              >
                Explore Traditional Nikah &rarr;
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
