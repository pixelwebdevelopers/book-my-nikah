import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Clock } from "lucide-react";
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
  title: "Nikah Khawan for Shadi Hall in Rawalpindi — Murree Rd, Chaklala & Bahria",
  description:
    "Book a punctual, RCB/CCB/MCR registered Nikah Khawan for your Shadi Hall or Marquee in Rawalpindi (Murree Road, Airport Road, Chaklala Scheme III, Bahria Town, DHA, Saddar) with official registration.",
  path: "/traditional-nikah/rawalpindi/shadi-hall",
  keywords: [
    "Nikah Khawan for Shadi Hall in Rawalpindi",
    "Murree Road Marquee Nikah Khawan",
    "Bahria Town Rawalpindi Marquee Qazi",
    "Chaklala Airport Road Hall Nikah",
    "Barat Nikah Khawan Rawalpindi",
  ],
});

const RAWALPINDI_HALL_TIMELINE = [
  {
    step: "01",
    title: "24h WhatsApp Nikah Nama Pre-Draft",
    detail: "Share CNICs and Haq Mehr / Columns 13–19 details a day prior so there are zero handwriting delays at the hall.",
  },
  {
    step: "02",
    title: "Early Marquee Arrival",
    detail: "Our Rawalpindi Nikah Khawan arrives 20 minutes early, accounting for Murree Road, Saddar, or GT Road wedding traffic.",
  },
  {
    step: "03",
    title: "Bridal Suite Signing + Stage Khutbah",
    detail: "Verify signatures calmly in the bridal room first, followed by Khutbah, Ijab-o-Qubool, and Dua on the main marquee mic.",
  },
  {
    step: "04",
    title: "Pre-10 PM Finish & RCB/CCB/MCR Entry",
    detail: "Wrap up smoothly ahead of Punjab's 10:00 PM curfew and receive stamped Nikah Nama copies immediately.",
  },
];

const RAWALPINDI_CORRIDORS = [
  {
    corridor: "Murree Road & Shamsabad",
    venues: "Classic city shadi halls & multi-floor banquets",
    note: "Allow 25 min Murree Road evening traffic buffer",
    authority: "Municipal Corporation Rawalpindi (MCR)",
  },
  {
    corridor: "Airport Road & Chaklala Scheme III",
    venues: "Grand marquees & garrison / club halls",
    note: "Confirm exact marquee gate & bridal suite floor beforehand",
    authority: "Chaklala Cantonment Board (CCB)",
  },
  {
    corridor: "GT Road, Bahria Town & DHA Phase 2",
    venues: "Resort marquees, club ballrooms & outdoor lawns",
    note: "Schedule Nikah 30 mins before dinner service opens",
    authority: "Rawalpindi District / Cantt UC",
  },
  {
    corridor: "Saddar, Mall Road & Peshawar Road",
    venues: "Cantonment halls, mess lawns & heritage clubs",
    note: "Coordinate mess/club entry pass for your Nikah Khawan",
    authority: "Rawalpindi Cantonment Board (RCB)",
  },
];

const RAWALPINDI_HALL_REVIEWS = [
  {
    couple: "Salman & Iqra",
    area: "Airport Road Marquee, Rawalpindi",
    quote:
      "Murree Road and Airport Road traffic was packed, yet Maulana sahib arrived 20 minutes early. Everything finished well before 10 PM.",
  },
  {
    couple: "Waqas & Maryam",
    area: "Bahria Town Marquee, Rawalpindi",
    quote:
      "Pre-checking CNICs on WhatsApp made the hall signing effortless. Both families were very happy.",
  },
  {
    couple: "Taimoor & Hira",
    area: "Saddar Cantt Lawn, Rawalpindi",
    quote:
      "Clear Urdu and English Khutbah and quick RCB Union Council registration for our NADRA MRC.",
  },
];

const RAWALPINDI_HALL_FAQS = [
  {
    question: "How do we plan around Punjab's 10:00 PM hall curfew in Rawalpindi?",
    answer:
      "Rawalpindi marquees and shadi halls enforce the 10:00 PM closing rule. Scheduling your Nikah between 7:45 PM and 8:45 PM gives ample time before dinner and Rukhsati.",
  },
  {
    question: "Do your Nikah Khawans serve Murree Road, Airport Road, and Bahria Town marquees?",
    answer:
      "Yes. We cover all major Rawalpindi corridors including Murree Road, Shamsabad, Chaklala Scheme III, Airport Road, Saddar, DHA Phase 2, and Bahria Town.",
  },
  {
    question: "Should we sign the Nikah Nama on stage or in the bridal room?",
    answer:
      "Signing in the quiet bridal/VIP room first prevents ink errors and background noise, while the Khutbah and Dua still take place on the main stage.",
  },
  {
    question: "What if the Barat is delayed by GT Road or Murree Road traffic?",
    answer:
      "Keep your assigned Nikah Khawan informed on WhatsApp. We build buffer time between evening bookings to accommodate reasonable delays.",
  },
  {
    question: "Do we need two cordless mics at the Rawalpindi shadi hall?",
    answer:
      "Yes—ask your hall manager to keep two cordless microphones ready at the Nikah partition.",
  },
  {
    question: "Can army/garrison mess or club halls in Saddar & Chaklala book your Nikah Khawan?",
    answer:
      "Yes. Simply share the gate pass or entry instructions on WhatsApp a day prior.",
  },
  {
    question: "Is a Shadi Hall Nikah in Rawalpindi valid for NADRA MRC?",
    answer:
      "Yes. Entered in the RCB, CCB, or MCR register, it produces your computerized NADRA MRC within 3 to 7 working days.",
  },
  {
    question: "How far in advance should we book for weekend Barat dates in Rawalpindi?",
    answer:
      "Booking 7 to 14 days ahead is recommended for weekend evening slots.",
  },
];

async function RawalpindiHallProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Rawalpindi");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Rawalpindi"
      hideCityFilter
    />
  );
}

export default function RawalpindiShadiHallNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Rawalpindi", path: "/traditional-nikah/rawalpindi" },
      { name: "Shadi Hall", path: "/traditional-nikah/rawalpindi/shadi-hall" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Shadi Hall in Rawalpindi",
      serviceType: "Shadi Hall & Marquee Nikah Service",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Rawalpindi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: RAWALPINDI_HALL_FAQS.map((f) => ({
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
            { label: "Rawalpindi", href: "/traditional-nikah/rawalpindi" },
            { label: "Shadi Hall / Marquee" },
          ]}
          badge="Rawalpindi · Marquees, Halls & Club Lawns"
          title="Nikah Khawan for Shadi Hall &amp; Marquee in Rawalpindi"
          description="Book a punctual, RCB, CCB &amp; MCR registered Nikah Khawan for your Shadi Hall or Marquee across Murree Road, Airport Road, Chaklala Scheme III, Saddar, DHA, and Bahria Town."
          imageSrc={VENUE_IMAGES["shadi-hall"]}
          imageAlt="Rawalpindi shadi hall and marquee stage prepared for a Nikah ceremony"
          primaryCta={{ label: "Book Hall Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Rawalpindi Venues", href: "/traditional-nikah/rawalpindi" }}
        />

        {/* 4-Stage Timeline */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Our Nikah Khawan Runs Your Rawalpindi Hall Ceremony
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {RAWALPINDI_HALL_TIMELINE.map((item) => (
                <article key={item.step} className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-brand-ink-on-dark">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold text-brand-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="providers" className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Registered Nikah Khawans for Rawalpindi Shadi Halls
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your marquee name, road corridor, and Barat date.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <RawalpindiHallProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Corridors Table + Curfew */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Banquet &amp; Marquee Corridors Covered
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Corridor</th>
                    <th className="px-5 py-3.5 font-semibold">Venue Types</th>
                    <th className="px-5 py-3.5 font-semibold">Traffic &amp; Timing Note</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {RAWALPINDI_CORRIDORS.map((row) => (
                    <tr key={row.corridor}>
                      <td className="px-5 py-4 font-semibold text-brand-ink">{row.corridor}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.venues}</td>
                      <td className="px-5 py-4 text-brand-ink-secondary">{row.note}</td>
                      <td className="px-5 py-4 font-medium text-brand-primary">{row.authority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Clock className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">10:00 PM Punjab Hall Curfew</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  Pre-drafting the Punjab Nikah Nama 24 hours ahead keeps your ceremony on schedule before 8:45 PM so dinner and Rukhsati never feel rushed.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Building2 className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Bridal Suite Signing + Stage Khutbah</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  Signatures are verified peacefully in the bridal room before the stage Khutbah and Dua over the marquee sound system.
                </p>
              </div>
            </div>
          </div>
        </section>

        <AeoSummaryTable
          headingId="rawalpindi-hall-summary"
          eyebrow="Rawalpindi Shadi Hall Quick Facts"
          title="Key Facts for Rawalpindi Banquet & Marquee Nikah"
          directAnswer="For a Shadi Hall or Marquee Nikah in Rawalpindi, schedule between 7:45 PM and 8:45 PM ahead of Punjab's 10:00 PM curfew, pre-verify CNICs 24 hours before on WhatsApp, and register with RCB, CCB, or MCR for NADRA MRC."
          rows={[
            { label: "Recommended Slot", value: "7:45 PM – 8:45 PM (before 10 PM curfew)" },
            { label: "Corridors", value: "Murree Rd, Airport Rd, Chaklala III, Saddar, Bahria Town" },
            { label: "Authorities", value: "RCB, CCB, or MCR Union Councils" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
          ]}
        />

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Shadi Hall &amp; Marquee Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {RAWALPINDI_HALL_REVIEWS.map((rev) => (
                <figure key={rev.couple} className="rounded-2xl border border-brand-border bg-brand-bg p-6 shadow-xs">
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

        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Rawalpindi Shadi Hall Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={RAWALPINDI_HALL_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/rawalpindi/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/rawalpindi/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/rawalpindi/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Rawalpindi</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
