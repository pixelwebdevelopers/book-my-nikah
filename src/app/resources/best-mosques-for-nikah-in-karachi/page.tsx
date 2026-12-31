import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Best Mosques for Nikah in Karachi: Permissions & Timings",
  description:
    "Practical guide to Masjid Nikah in Karachi: popular areas (DHA, Clifton, PECHS, Gulshan, North Nazimabad), committee permissions, prayer timings, and licensed Nikah Khawan booking.",
  path: "/resources/best-mosques-for-nikah-in-karachi",
  type: "article",
  keywords: [
    "Best mosques for Nikah in Karachi",
    "Masjid Nikah Karachi permissions",
    "Nikah Khawan for Masjid in Karachi",
    "DHA Clifton Masjid Nikah booking",
  ],
});

const KARACHI_MOSQUE_ZONES = [
  {
    label: "DHA Phases 1–8 & Clifton",
    value: "Masjid-e-Tooba, DHA Phase 6/8 Jamia Masajid & Clifton Block 2–9 mosques (book committee slot 3–7 days ahead)",
  },
  {
    label: "PECHS, Bahadurabad & Tariq Road",
    value: "Central Jamia Masajid with dedicated side halls or courtyard seating for post-Asr ceremonies",
  },
  {
    label: "Gulshan-e-Iqbal & Gulistan-e-Jauhar",
    value: "Neighborhood Jamia Masajid requiring written committee approval & CNIC copies beforehand",
  },
  {
    label: "North Nazimabad & Federal B Area",
    value: "Established Jamia Masajid offering separate ladies' family seating or home-plus-masjid coordination",
  },
  {
    label: "Best Ceremony Time Slots",
    value: "30–45 minutes after Asr or after Maghrib (avoiding Friday Jummah rush unless pre-approved)",
  },
  {
    label: "Legal Registration Authority",
    value: "Clifton Cantonment Board (CBC) for DHA/Clifton; local TMC Union Council for rest of Karachi",
  },
];

const MOSQUE_ETIQUETTE = [
  "Obtain written/verbal confirmation from the Masjid Mutawalli or Committee at least 3–5 days prior.",
  "Confirm whether your Masjid Imam holds an active TMC/CBC Nikah Registrar license—if not, bring a licensed Nikah Khawan.",
  "Keep photography and videography discreet and strictly inside permitted areas of the Masjid.",
  "Arrive 15 minutes early with original CNICs and two adult witnesses so the ceremony finishes before the next Azan.",
];

const KARACHI_MOSQUE_FAQS = [
  {
    question: "Can the Masjid Imam in Karachi register our official Nikah Nama?",
    answer:
      "Only if that specific Imam holds an active government Nikah Registrar license for the local TMC or Cantonment ward. Many Masjid Imams lead the religious Khutbah only—so booking a licensed Nikah Khawan ensures your Form II Nikah Nama is legally registered for NADRA MRC.",
  },
  {
    question: "Which time is best for a Masjid Nikah in Karachi?",
    answer:
      "After Asr (4:30 PM – 5:30 PM depending on season) or right after Maghrib are the quietest and most preferred slots at Karachi mosques.",
  },
  {
    question: "Where does the bride sit during a Masjid Nikah in Karachi?",
    answer:
      "Larger Jamia Masajid in DHA, Clifton, and PECHS offer a separate ladies' section, or the bride signs at home/car beforehand in the presence of her Wali and witnesses while the groom's assembly takes place inside the Masjid.",
  },
  {
    question: "Do Karachi mosques charge a booking fee for Nikah?",
    answer:
      "Some Masajid request a modest cleanliness/utility donation to the Masjid fund, while others charge nothing. This is separate from the licensed Nikah Khawan's statutory and registration fee.",
  },
];

export default function BestMosquesKarachiPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    {
      name: "Best Mosques for Nikah in Karachi",
      path: "/resources/best-mosques-for-nikah-in-karachi",
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Best Mosques for Nikah in Karachi: Permissions & Timings",
    description:
      "Area-by-area guide to booking a Masjid Nikah in Karachi with committee permissions, timings, and TMC/CBC legal registration.",
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/resources/best-mosques-for-nikah-in-karachi`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: KARACHI_MOSQUE_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink">
      <JsonLd data={[breadcrumb, articleSchema, faqSchema]} />
      <SiteHeader />

      <main>
        <PageHero
          badge="Karachi Masjid Guide"
          title="Best Mosques for Nikah in Karachi: Permissions & Timings"
          description="Plan a dignified Sunnah Masjid Nikah in DHA, Clifton, PECHS, Gulshan, or North Nazimabad with proper TMC or CBC registration."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Karachi Masjid Nikah Guide" },
          ]}
          imageSrc="/images/venues/nikah-mosque.webp"
          imageAlt="Serene Pakistani mosque courtyard prepared for a Sunnah Nikah ceremony"
          primaryCta={{
            label: "Book Karachi Masjid Nikah Khawan",
            href: "/traditional-nikah/karachi/mosque",
          }}
          secondaryCta={{
            label: "All Karachi Services",
            href: "/traditional-nikah/karachi",
          }}
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <Building2 className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Karachi Mosque Coordination
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink">
                How Masjid Nikah Bookings Work in Karachi
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                Holding your Nikah inside a Masjid follows the prophetic Sunnah
                and keeps the ceremony focused, peaceful, and modest. Across
                Karachi, each mosque committee sets its own prayer-window rules
                and guest guidelines—and{" "}
                <strong className="text-brand-ink">
                  pairing your Masjid slot with a TMC/CBC-licensed Nikah Khawan
                </strong>{" "}
                guarantees your Nikah Nama is legally valid for NADRA MRC.
              </p>
            </div>

            <AeoSummaryTable
              headingId="karachi-masjid-overview"
              eyebrow="Karachi Areas & Timings"
              title="Karachi Masjid Nikah Planning Overview"
              directAnswer="Most Jamia Masajid in DHA, Clifton, PECHS, Gulshan, and North Nazimabad host Nikah ceremonies after Asr or Maghrib with prior committee approval and a TMC/CBC-licensed Nikah Khawan."
              rows={KARACHI_MOSQUE_ZONES}
            />

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <Clock className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Practical Checklist
                </span>
              </div>
              <h2 className="mt-2 font-serif text-xl font-bold text-brand-ink">
                4 Things to Confirm Before Ceremony Day
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-brand-ink-secondary">
                {MOSQUE_ETIQUETTE.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 rounded-2xl border border-brand-border bg-brand-surface-warm p-6">
              <Link
                href="/traditional-nikah/karachi/mosque"
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary-hover"
              >
                <span>Book Masjid Nikah Khawan in Karachi</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/resources/sunnah-of-masjid-nikah-etiquette"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Sunnah &amp; Etiquette of Masjid Nikah</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={KARACHI_MOSQUE_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
