import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";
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
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Urgent Same-Day Nikah Khawan in Karachi: Fast Booking Guide (2027)",
  description:
    "Need an urgent same-day Nikah Khawan in Karachi? Learn how rapid doorstep dispatch, WhatsApp Form II pre-drafting, Sindh 18+ CNIC checks, and TMC/CBC registration work.",
  path: "/resources/urgent-same-day-nikah-karachi",
  type: "article",
  keywords: [
    "Urgent Nikah Khawan Karachi",
    "Same day Nikah service Karachi",
    "Emergency Nikah Khawan Karachi",
    "Book Nikah Khawan today Karachi",
    "24/7 Nikah Khawan Karachi",
  ],
});

const URGENT_STEPS = [
  {
    step: "01",
    name: "Share CNICs & Venue on WhatsApp",
    text: "Send clear photos of bride, groom, and witness CNICs along with your Karachi neighborhood (DHA, Clifton, Gulshan, Johar, Nazimabad, PECHS) and preferred time.",
  },
  {
    step: "02",
    name: "Pre-Draft Form II Before Arrival",
    text: "Sharing details upfront allows the licensed Nikah Khawan to pre-verify 18+ age compliance under Sindh law and pre-draft the Nikah Nama, saving 30+ minutes on site.",
  },
  {
    step: "03",
    name: "On-Site Khutbah, Signing & Thumbprints",
    text: "The Nikah Khawan arrives at your home, masjid, or chamber with a bound serially numbered Form II register, conducts the ceremony, and hands over official copies.",
  },
  {
    step: "04",
    name: "TMC / CBC Filing for NADRA MRC",
    text: "Copy 4 is logged with the relevant Town Municipal Corporation or Clifton Cantonment Board so your computerized NADRA Marriage Registration Certificate can be issued.",
  },
];

const URGENT_ROWS = [
  {
    label: "Typical Same-Day Notice",
    value: "2 to 4 hours across major Karachi zones (subject to slot availability)",
  },
  {
    label: "Minimum Legal Age (Sindh)",
    value: "Strictly 18+ for both bride and groom with original CNICs",
  },
  {
    label: "Accepted Karachi Venues",
    value: "Home, Masjid, Shadi Hall / Marquee, or Registrar Chamber",
  },
  {
    label: "Same-Day Takeaway",
    value: "Signed & stamped official Form II Nikah Nama copies immediately after Nikah",
  },
];

const URGENT_OPTIONS = [
  {
    option: "Doorstep Home / Masjid Dispatch",
    bestFor: "Families wanting a private home or neighborhood mosque ceremony today",
    turnaround: "2–4 hours across DHA, Clifton, PECHS, Gulshan, Johar & Nazimabad",
  },
  {
    option: "Private Registrar Chamber / Court Marriage",
    bestFor: "Couples needing witnesses, affidavits, and same-day legal filing in one visit",
    turnaround: "Same-day appointment during legal working hours",
  },
  {
    option: "Urgent Online Video Nikah",
    bestFor: "One spouse abroad with an urgent flight or visa timeline",
    turnaround: "Same-day Google Meet / Zoom ceremony once Wakeel & CNICs are ready",
  },
];

const URGENT_FAQS = [
  {
    question: "Can I book a licensed Nikah Khawan in Karachi on the same day?",
    answer:
      "Yes. When you share CNICs, witness details, and your Karachi location early via WhatsApp, a local Union Council or CBC-licensed Nikah Khawan can often be arranged within a few hours.",
  },
  {
    question: "What warning signs should I avoid with 'instant' Nikah agents in Karachi?",
    answer:
      "Never accept loose photocopied Nikah Nama sheets, an officiant who refuses to share their Union Council license number, or anyone willing to bypass 18+ age verification in Sindh.",
  },
  {
    question: "Does an urgent same-day Nikah still qualify for a NADRA MRC?",
    answer:
      "Yes—as long as the Nikah is solemnized by a government-licensed Nikah Registrar and entered into their bound Form II register for TMC/CBC submission.",
  },
  {
    question: "What if we prefer a private same-day Nikah at a chamber instead of home?",
    answer:
      "You can book a private same-day Court Marriage / Registrar Chamber appointment in Karachi with full legal paperwork and witnesses.",
  },
  {
    question: "Can an urgent Nikah be arranged late evening or on Sunday in Karachi?",
    answer:
      "Yes, registered Nikah Khawans frequently accommodate evening and Sunday home or mosque ceremonies when booked a few hours ahead via WhatsApp.",
  },
  {
    question: "What details should I send first on WhatsApp to save time?",
    answer:
      "Send clear photos of bride & groom CNICs (front and back), two witness CNICs, agreed Haq Mehr amount, your exact Karachi area, and preferred ceremony time.",
  },
];

export default function UrgentSameDayNikahKarachiPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    {
      name: "Urgent Same-Day Nikah in Karachi",
      path: "/resources/urgent-same-day-nikah-karachi",
    },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Urgent Same-Day Nikah Khawan in Karachi: Fast Booking Guide (2027)",
    description:
      "How to arrange a verified, legally registered same-day Nikah Khawan in Karachi without risking unregistered paperwork.",
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/resources/urgent-same-day-nikah-karachi`,
  };

  const howToSchema = buildHowToSchema({
    name: "How to Book an Urgent Same-Day Nikah Khawan in Karachi",
    description:
      "4-step urgent Nikah Khawan booking and pre-drafting workflow in Karachi.",
    steps: URGENT_STEPS.map((s) => ({ name: s.name, text: s.text })),
  });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: URGENT_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink">
      <JsonLd data={[breadcrumb, articleSchema, howToSchema, faqSchema]} />
      <SiteHeader />

      <main>
        <PageHero
          badge="Same-Day Karachi Dispatch · 2027"
          title="Urgent Same-Day Nikah Khawan in Karachi"
          description="How emergency doorstep or chamber Nikah bookings work in Karachi—with 18+ CNIC verification, pre-drafted Form II, and legal registration."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Urgent Same-Day Nikah Karachi" },
          ]}
          imageSrc="/images/resources/urgent-same-day-nikah-karachi.jpg"
          imageAlt="Elegant Karachi home drawing room setup for same-day Nikah ceremony"
          primaryCta={{
            label: "Book Karachi Nikah Khawan Now",
            href: "/traditional-nikah/karachi",
          }}
          secondaryCta={{
            label: "Karachi Court Marriage",
            href: "/court-marriage/karachi",
          }}
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-brand-primary">
                <Clock className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Fast Without Cutting Legal Corners
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink">
                How Same-Day Nikah Booking Works Safely
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink-secondary sm:text-base">
                Travel schedules, sudden family gatherings, or visa deadlines
                often require a Nikah on short notice. Even when booking on the
                same day in Karachi,{" "}
                <strong className="text-brand-ink">
                  every statutory check under MFLO 1961 and Sindh law must stay
                  intact
                </strong>{" "}
                so your Nikah Nama is never rejected by NADRA or an embassy.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {URGENT_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-brand-border bg-brand-surface p-5"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-accent-ink">
                    Step {s.step}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-bold text-brand-ink">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>

            <AeoSummaryTable
              headingId="urgent-karachi-facts"
              eyebrow="Same-Day Dispatch"
              title="Urgent Karachi Nikah Quick Facts"
              directAnswer="Licensed Karachi Nikah Khawans can often be dispatched within 2–4 hours when bride, groom, and witness CNICs are shared upfront for Sindh 18+ verification."
              rows={URGENT_ROWS}
            />

            {/* Comparison of Urgent Options */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-brand-primary">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Choose Your Format
                </span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-ink">
                3 Same-Day Nikah Options in Karachi
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-brand-border bg-brand-surface-subtle text-xs uppercase text-brand-ink-secondary">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Option</th>
                      <th className="px-5 py-3.5 font-semibold">Best For</th>
                      <th className="px-5 py-3.5 font-semibold">Typical Turnaround</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {URGENT_OPTIONS.map((row) => (
                      <tr key={row.option}>
                        <td className="px-5 py-4 font-semibold text-brand-ink">
                          {row.option}
                        </td>
                        <td className="px-5 py-4 text-brand-ink-secondary">
                          {row.bestFor}
                        </td>
                        <td className="px-5 py-4 text-brand-primary font-medium">
                          {row.turnaround}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-ink">
                    Protect Yourself From Unregistered Agents
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-ink-secondary">
                    Always confirm the Nikah Khawan brings a{" "}
                    <strong className="text-brand-ink">
                      bound, serially numbered Form II register
                    </strong>{" "}
                    and agrees on total inclusive charges (ceremony + TMC/CBC
                    submission) before arriving.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 rounded-2xl border border-brand-border bg-brand-surface-warm p-6">
              <Link
                href="/traditional-nikah/karachi"
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary-hover"
              >
                <span>Connect With Karachi Nikah Khawan</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/resources/documents-required-for-nikah-in-karachi"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                <span>Karachi Document Checklist</span>
              </Link>
              <Link
                href="/resources/best-mosques-for-nikah-in-karachi"
                className="inline-flex items-center gap-2 rounded-full border border-brand-border-strong bg-brand-surface px-5 py-2.5 text-sm font-semibold text-brand-ink hover:border-brand-accent"
              >
                <span>Best Mosques for Nikah in Karachi</span>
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
              <FaqAccordion items={URGENT_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
