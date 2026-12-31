import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Best Mosques for Nikah in Karachi: Permissions, Timings & Guide (2027)",
  description:
    "Complete 2027 guide to Masjid Nikah in Karachi: DHA, Clifton, PECHS, Gulshan, and North Nazimabad mosque permissions, prayer timings, ladies seating, and licensed Nikah Khawan booking.",
  path: "/resources/best-mosques-for-nikah-in-karachi",
  type: "article",
  keywords: [
    "Best mosques for Nikah in Karachi",
    "Masjid Nikah Karachi permissions timings",
    "Nikah Khawan for Masjid in Karachi",
    "Masjid-e-Tooba Nikah booking",
    "DHA Clifton Masjid Nikah guide",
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

const AREA_MATRIX = [
  {
    zone: "DHA & Clifton",
    notableSettings: "Masjid-e-Tooba, Defence Phase 5/6/8 Jamia Masajid",
    seating: "Separate ladies gallery / hall available in major mosques",
    authority: "Clifton Cantonment Board (CBC)",
  },
  {
    zone: "PECHS & Bahadurabad",
    notableSettings: "Block 2 & Block 6 Jamia Masajid, Alamgir Masjid area",
    seating: "Side courtyard or nearby home signing for bride",
    authority: "Chanesar / Jamshed TMC",
  },
  {
    zone: "Gulshan & Jauhar",
    notableSettings: "Block 13-D, Block 10 & Jauhar Jamia Masajid",
    seating: "Men's main hall; bride signs in family room or home",
    authority: "Gulshan / Safoora TMC",
  },
  {
    zone: "North Nazimabad & FB Area",
    notableSettings: "Block H, Block N & Karimabad Jamia Masajid",
    seating: "Family hall coordination available on request",
    authority: "Nazimabad / Gulberg TMC",
  },
];

const MOSQUE_ETIQUETTE = [
  "Obtain written or confirmed verbal permission from the Masjid Mutawalli / Committee at least 3–5 days prior.",
  "Confirm whether your Masjid Imam holds an active TMC/CBC Nikah Registrar license—if not, bring a licensed Nikah Khawan.",
  "Keep photography and videography discreet, silent, and strictly inside permitted areas of the Masjid.",
  "Arrive 15 minutes early with original CNICs and two adult witnesses so the ceremony finishes cleanly before the next Azan.",
  "Coordinate dates (chuharay) or dry-fruit distribution cleanly with mosque staff so carpets stay spotless.",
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
      "After Asr (around 4:30 PM – 5:30 PM depending on season) or right after Maghrib are the quietest and most preferred slots at Karachi mosques.",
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
  {
    question: "Can we book a Masjid Nikah in Karachi on Friday after Jummah?",
    answer:
      "Friday post-Jummah is possible at select mosques if pre-approved by the committee, though Asr or Maghrib slots on weekends offer much calmer parking and seating for guests.",
  },
  {
    question: "How far in advance should we book a Nikah Khawan for a Karachi mosque?",
    answer:
      "Book at least 3–7 days in advance for weekend Asr/Maghrib slots—especially during peak wedding seasons (Rabi-ul-Awwal, Shawwal, and winter months).",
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
    headline:
      "Best Mosques for Nikah in Karachi: Permissions, Timings & Guide (2027)",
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
          badge="Karachi Masjid Guide · 2027"
          title="Best Mosques for Nikah in Karachi: Permissions & Timings"
          description="Plan a dignified Sunnah Masjid Nikah in DHA, Clifton, PECHS, Gulshan, or North Nazimabad with proper TMC or CBC registration."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Karachi Masjid Nikah Guide" },
          ]}
          imageSrc="/images/resources/karachi-best-mosques-nikah.jpg"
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

            {/* Zone Matrix */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-primary">
                <MapPin className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Karachi Zone Comparison
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink">
                Karachi Masjid Zones, Family Seating &amp; Registration Wards
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-brand-border bg-brand-surface-subtle text-xs uppercase text-brand-ink-secondary">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Zone</th>
                      <th className="px-5 py-3.5 font-semibold">Popular Areas / Masajid</th>
                      <th className="px-5 py-3.5 font-semibold">Ladies Seating</th>
                      <th className="px-5 py-3.5 font-semibold">Authority</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {AREA_MATRIX.map((row) => (
                      <tr key={row.zone}>
                        <td className="px-5 py-4 font-semibold text-brand-ink">
                          {row.zone}
                        </td>
                        <td className="px-5 py-4 text-brand-ink-secondary">
                          {row.notableSettings}
                        </td>
                        <td className="px-5 py-4 text-brand-ink-secondary">
                          {row.seating}
                        </td>
                        <td className="px-5 py-4 font-medium text-brand-primary">
                          {row.authority}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <Clock className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Practical Checklist
                </span>
              </div>
              <h2 className="mt-2 font-serif text-xl font-bold text-brand-ink">
                5 Things to Confirm Before Ceremony Day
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

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-ink">
                    Don&apos;t Assume Every Masjid Imam Is a Licensed Registrar
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-ink-secondary">
                    Always ask for the Imam&apos;s{" "}
                    <Link
                      href="/resources/verify-nikah-khwan-union-council-license"
                      className="font-semibold text-brand-primary hover:underline"
                    >
                      Union Council / CBC license number
                    </Link>{" "}
                    beforehand. If the mosque Imam only recites the Khutbah,
                    book a registered Karachi Nikah Khawan to bring the bound
                    Form II register.
                  </p>
                </div>
              </div>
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
              <Link
                href="/resources/documents-required-for-nikah-in-karachi"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Karachi Document Checklist</span>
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
