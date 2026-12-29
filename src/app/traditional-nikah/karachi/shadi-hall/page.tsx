import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProvidersByService } from "@/lib/services-data";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { AeoSummaryTable } from "@/components/services/AeoSummaryTable";
import { ServiceProvidersList } from "@/components/services/ServiceProvidersList";
import { VENUE_IMAGES } from "@/components/services/TraditionalVenueCards";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Nikah Khawan for Shadi Hall in Karachi — Marquee & Banquet Nikah",
  description:
    "Book a punctual, registered Nikah Khawan for your Shadi Hall, Banquet, or Lawn Marquee in Karachi (Shahrah-e-Faisal, Clifton, DHA Phase 8, Karsaz, North Nazimabad) with complete Nikah Nama registration.",
  path: "/traditional-nikah/karachi/shadi-hall",
  keywords: [
    "Nikah Khawan for Shadi Hall in Karachi",
    "Nikah in Marquee Karachi",
    "Banquet Hall Nikah Khawan Karachi",
    "Qazi for Barat in Karachi",
    "Shahrah-e-Faisal Shadi Hall Nikah",
  ],
});

const BANQUET_CORRIDORS = [
  {
    corridor: "Shahrah-e-Faisal & Karsaz",
    venues: "Banquet halls, lawns & Defence/PECHS club venues",
    trafficNote: "Allow 30–40 min peak evening buffer (7:30 PM – 9:30 PM)",
    authority: "Jinnah / Gulshan TMC or FCB",
  },
  {
    corridor: "Clifton & DHA Phase 8 Sea-View",
    venues: "Beachfront marquees, club lawns & luxury ballrooms",
    trafficNote: "Coordinate gate pass & VIP room access with event manager",
    authority: "Clifton Cantonment Board (CBC)",
  },
  {
    corridor: "North Nazimabad & Sakhi Hassan",
    venues: "Shahrah-e-Noor Jahan lawns & family banquet halls",
    trafficNote: "High weekend Barat volume—pre-book 7+ days ahead",
    authority: "Nazimabad / North Nazimabad TMC",
  },
  {
    corridor: "Rashid Minhas Road & Gulistan-e-Jauhar",
    venues: "Large multi-hall marquees & outdoor lawns",
    trafficNote: "Schedule Nikah 30 mins before dinner service opens",
    authority: "Gulshan / Safoora TMC",
  },
];

const HALL_TIMELINE = [
  {
    step: "01",
    title: "Pre-Event WhatsApp Verification",
    detail: "Share CNICs of the couple and two witnesses a day before the Barat so the Nikah Nama is drafted accurately in advance.",
  },
  {
    step: "02",
    title: "Punctual Hall Arrival",
    detail: "Our Karachi Nikah Khawan arrives 20 minutes before your scheduled Nikah slot, accounting for Shahrah-e-Faisal or Rashid Minhas traffic.",
  },
  {
    step: "03",
    title: "Quiet Signing + Stage Khutbah",
    detail: "We recommend verifying signatures in a quiet bridal/VIP room first, followed by a clear Khutbah and Dua on the main stage mic.",
  },
  {
    step: "04",
    title: "Same-Night Nikah Nama Handover",
    detail: "Receive your signed copies immediately and track Union Council / CBC register entry for your NADRA MRC.",
  },
];

const SHADI_HALL_FAQS = [
  {
    question: "How do we avoid delays during a Karachi Shadi Hall Barat Nikah?",
    answer:
      "Send CNIC photos and Haq Mehr details via WhatsApp 24 hours earlier so the Nikah Nama is pre-filled. That reduces on-site paperwork to just 10 minutes before the stage Khutbah.",
  },
  {
    question: "Should the Nikah Nama be signed on the main stage or in the bridal room?",
    answer:
      "In busy Karachi banquet halls, signing and verifying CNICs in the quiet bridal/VIP room prevents noise mistakes, while the Khutbah, Ijab-o-Qubool, and Dua can still be announced on the stage.",
  },
  {
    question: "Do your Nikah Khawans stay available for evening slots before Karachi's venue curfew?",
    answer:
      "Yes. Our registrars coordinate around Sindh's banquet closing hours (typically 10:00 PM–11:00 PM) and recommend scheduling the Nikah between 8:30 PM and 9:30 PM.",
  },
  {
    question: "Is sound system / mic coordination required at the banquet hall?",
    answer:
      "Yes—ask your hall manager to keep two cordless microphones ready at the Nikah partition (pardah) so both families hear the Ijab-o-Qubool clearly.",
  },
  {
    question: "What if the Barat arrives late due to Karachi traffic?",
    answer:
      "Let your assigned Nikah Khawan know on WhatsApp before the event. Because we schedule buffer time between evening bookings, minor Barat delays are accommodated smoothly.",
  },
  {
    question: "Can we book the same Nikah Khawan for both DHA Phase 8 marquees and North Nazimabad halls?",
    answer:
      "Yes, we assign the nearest registered Karachi Nikah Khawan based on your exact banquet corridor so travel delays are minimized.",
  },
  {
    question: "Are 18+ CNICs strictly verified at Karachi shadi halls?",
    answer:
      "Yes. Under the Sindh Child Marriage Restraint Act 2013, both bride and groom must be 18+ with original CNICs or NICOPs verified before the ceremony.",
  },
  {
    question: "How much does a Nikah Khawan for a Shadi Hall in Karachi charge?",
    answer:
      "Fees depend on the hall corridor (DHA Phase 8/Clifton vs. Shahrah-e-Faisal/North Nazimabad), evening timing, and whether TMC/CBC registration follow-up is included—shared upfront on WhatsApp.",
  },
];

const KARACHI_HALL_REVIEWS = [
  {
    couple: "Haris & Noor",
    area: "Shahrah-e-Faisal Banquet, Karachi",
    quote:
      "Despite heavy Shahrah-e-Faisal traffic, our Nikah Khawan arrived 20 minutes early. Signing in the bridal room before going on stage kept everything calm.",
  },
  {
    couple: "Saad & Fatima",
    area: "DHA Phase 8 Marquee, Karachi",
    quote:
      "Delivered a clear Urdu and English Khutbah over the hall sound system and handed over stamped Nikah Nama copies before dinner.",
  },
  {
    couple: "Tariq & Iqra",
    area: "North Nazimabad Lawn, Karachi",
    quote:
      "Zero hidden charges and fast TMC registration for our NADRA MRC.",
  },
];

async function KarachiHallProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Karachi");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Karachi"
      hideCityFilter
    />
  );
}

export default function KarachiShadiHallNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Karachi", path: "/traditional-nikah/karachi" },
      { name: "Shadi Hall", path: "/traditional-nikah/karachi/shadi-hall" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Shadi Hall in Karachi",
      serviceType: "Banquet & Marquee Nikah Service",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Karachi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SHADI_HALL_FAQS.map((f) => ({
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
            { label: "Traditional Nikah", href: "/traditional-nikah" },
            { label: "Karachi", href: "/traditional-nikah/karachi" },
            { label: "Shadi Hall / Marquee" },
          ]}
          badge="Karachi · Banquets, Lawns & Marquees"
          title="Nikah Khawan for Shadi Hall &amp; Marquee in Karachi"
          description="Punctual, registered Nikah Khawans for Barat &amp; Nikah ceremonies across Shahrah-e-Faisal, DHA Phase 8, Clifton, Karsaz, North Nazimabad, and Rashid Minhas Road."
          imageSrc={VENUE_IMAGES["shadi-hall"]}
          imageAlt="Karachi shadi hall and marquee stage decorated for a Nikah ceremony"
          primaryCta={{ label: "Book Hall Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Karachi Venues", href: "/traditional-nikah/karachi" }}
        />

        <AeoSummaryTable
          headingId="karachi-hall-summary"
          eyebrow="Karachi Banquet Nikah"
          title="Shadi Hall & Marquee Nikah Coordination in Karachi"
          directAnswer="Booking a registered Nikah Khawan for a Karachi shadi hall or marquee requires pre-drafting the Nikah Nama 24 hours ahead, timing the ceremony before Sindh's 10–11 PM banquet curfew, and coordinating quiet VIP-room signing with stage Khutbah."
          rows={[
            { label: "Ideal Hall Slot", value: "8:30 PM – 9:45 PM (before dinner / curfew)" },
            { label: "Pre-Check", value: "18+ CNICs & Haq Mehr verified via WhatsApp 1 day prior" },
            { label: "Sound Setup", value: "2 cordless mics at stage/pardah partition" },
            { label: "Registration", value: "Karachi TMC or Clifton Cantonment Board (CBC)" },
          ]}
        />

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Karachi Shadi Halls
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your hall name, corridor, and Barat date to lock your ceremony slot.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <KarachiHallProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* 4-Stage Execution Timeline */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Our Nikah Khawan Runs Your Shadi Hall Ceremony
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HALL_TIMELINE.map((item) => (
                <article key={item.step} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-ink-on-dark">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">{item.detail}</p>
                </article>
              ))}
            </div>

            {/* VIP Room vs Stage Comparison */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Sparkles className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Bridal / VIP Room Signing (Recommended)</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  Best for large 400+ guest Karachi marquees. The bride, groom, and witnesses verify all 25 Nikah Nama columns in peace without stage crowding or background music.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Building2 className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Main Stage Pardah Ceremony</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  After paperwork is checked, our Nikah Khawan delivers the Khutbah, conducts Ijab-o-Qubool over the hall sound system, and leads the family Dua.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Karachi Banquet Corridors Table */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Banquet Corridors &amp; Planning Notes
            </h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Hall Corridor</th>
                    <th className="px-5 py-3.5 font-semibold">Venue Types</th>
                    <th className="px-5 py-3.5 font-semibold">Karachi Traffic &amp; Timing Note</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {BANQUET_CORRIDORS.map((row) => (
                    <tr key={row.corridor}>
                      <td className="px-5 py-4 font-semibold text-brand-ink">{row.corridor}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.venues}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.trafficNote}</td>
                      <td className="px-5 py-4 font-medium text-brand-primary">{row.authority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Karachi Shadi Hall Reviews */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Shadi Hall &amp; Marquee Couple Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {KARACHI_HALL_REVIEWS.map((rev) => (
                <figure key={rev.couple} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <div className="text-sm text-brand-rating" aria-label="5 out of 5 stars">★★★★★</div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-brand-ink-secondary">
                    &ldquo;{rev.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 border-t border-brand-border pt-3 text-xs">
                    <span className="font-semibold text-brand-ink">{rev.couple}</span>
                    <span className="block text-brand-ink-muted">{rev.area}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Karachi Shadi Hall Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={SHADI_HALL_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/karachi/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/karachi/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/karachi/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-bg px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Karachi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
