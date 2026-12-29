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
  title: "Nikah Khawan for Shadi Hall in Multan — Bosan Rd, Cantt & Marquee Nikah",
  description:
    "Book a punctual, MCB/MCM registered Nikah Khawan for your Shadi Hall or Marquee in Multan (Bosan Road, Multan Cantt, Northern Bypass, Abdali Road, DHA Multan) with official registration.",
  path: "/traditional-nikah/multan/shadi-hall",
  keywords: [
    "Nikah Khawan for Shadi Hall in Multan",
    "Bosan Road Marquee Nikah Khawan Multan",
    "Multan Cantt Banquet Hall Qazi",
    "Northern Bypass Marquee Nikah Multan",
    "Barat Nikah Khawan Multan",
  ],
});

const MULTAN_HALL_TIMELINE = [
  {
    step: "01",
    title: "24h WhatsApp CNIC Pre-Check",
    detail: "Share CNICs and Haq Mehr / Columns 13–19 details a day prior so the Punjab Nikah Nama is drafted accurately.",
  },
  {
    step: "02",
    title: "Early Marquee Arrival",
    detail: "Our Multan Nikah Khawan arrives 20 minutes early across Bosan Road, Multan Cantt, Abdali Road, or Northern Bypass.",
  },
  {
    step: "03",
    title: "Bridal Suite Signing + Stage Khutbah",
    detail: "Verify signatures quietly in the bridal room, then hold the Khutbah, Ijab-o-Qubool, and Dua on the main marquee mic.",
  },
  {
    step: "04",
    title: "Pre-10 PM Finish & MCB/MCM Entry",
    detail: "Ceremony wraps smoothly ahead of Punjab's 10:00 PM curfew with stamped Nikah Nama copies handed over immediately.",
  },
];

const MULTAN_CORRIDORS = [
  {
    corridor: "Bosan Road & Northern Bypass",
    venues: "Grand luxury marquees, resort halls & garden lawns",
    note: "Schedule Nikah 30 mins before dinner service opens",
    authority: "Metropolitan Corporation Multan (MCM)",
  },
  {
    corridor: "Multan Cantt & Abdali Road",
    venues: "Cantonment club halls, garrison messes & banquets",
    note: "Share gate pass instructions on WhatsApp beforehand",
    authority: "Multan Cantonment Board (MCB)",
  },
  {
    corridor: "Vehari Road & Shah Rukn-e-Alam",
    venues: "Family shadi halls & multi-floor banquets",
    note: "Confirm exact hall floor & bridal room access beforehand",
    authority: "MCM Union Council",
  },
  {
    corridor: "DHA Multan & Mattital Road",
    venues: "Modern club venues & outdoor wedding marquees",
    note: "Coordinate cordless mics at Nikah partition with hall manager",
    authority: "Multan District / Society UC",
  },
];

const MULTAN_HALL_REVIEWS = [
  {
    couple: "Salman & Maryam",
    area: "Bosan Road Marquee, Multan",
    quote:
      "Very punctual and dignified. Pre-checking CNICs on WhatsApp made the ceremony at the hall completely stress-free.",
  },
  {
    couple: "Bilal & Hira",
    area: "Multan Cantt Lawn, Multan",
    quote:
      "Everything finished smoothly before 8:45 PM ahead of the 10 PM curfew. MCB registration was fast.",
  },
  {
    couple: "Taimoor & Ayesha",
    area: "Northern Bypass Marquee, Multan",
    quote:
      "Clear Urdu Khutbah and zero hidden charges.",
  },
];

const MULTAN_HALL_FAQS = [
  {
    question: "How do we schedule around Punjab's 10:00 PM hall curfew in Multan?",
    answer:
      "Multan marquees enforce the 10:00 PM Punjab closing rule. Scheduling your Nikah between 7:45 PM and 8:45 PM ensures a relaxed ceremony before dinner.",
  },
  {
    question: "Do your Nikah Khawans cover Bosan Road, Northern Bypass, and Multan Cantt?",
    answer:
      "Yes. Our registered Multan Nikah Khawans serve Bosan Road, Northern Bypass, Multan Cantt, Abdali Road, Vehari Road, and DHA Multan.",
  },
  {
    question: "Should we sign the Nikah Nama in the bridal room or on stage?",
    answer:
      "Signing in the quiet bridal/VIP room prevents background noise errors, while the Khutbah, Ijab-o-Qubool, and Dua can still be announced on stage.",
  },
  {
    question: "What if the Barat arrives slightly late?",
    answer:
      "Keep your assigned Nikah Khawan informed on WhatsApp. We build buffer time between evening bookings.",
  },
  {
    question: "Do we need cordless microphones at the Multan shadi hall?",
    answer:
      "Yes—ask your hall coordinator to keep two cordless microphones ready at the Nikah partition.",
  },
  {
    question: "Is a Shadi Hall Nikah in Multan valid for NADRA MRC?",
    answer:
      "Yes. Entered in the MCB or MCM register, your NADRA MRC is typically issued within 3 to 7 working days.",
  },
  {
    question: "Can garrison/Cantt mess halls book your Nikah Khawan?",
    answer:
      "Yes—just share the entry pass details on WhatsApp a day prior.",
  },
  {
    question: "How early should we book for weekend Barat dates in Multan?",
    answer:
      "Booking 7 to 10 days ahead is recommended for weekend evening slots.",
  },
];

async function MultanHallProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Multan");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Multan"
      hideCityFilter
    />
  );
}

export default function MultanShadiHallNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Multan", path: "/traditional-nikah/multan" },
      { name: "Shadi Hall", path: "/traditional-nikah/multan/shadi-hall" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Shadi Hall in Multan",
      serviceType: "Shadi Hall & Marquee Nikah Service",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Multan" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MULTAN_HALL_FAQS.map((f) => ({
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
            { label: "Multan", href: "/traditional-nikah/multan" },
            { label: "Shadi Hall / Marquee" },
          ]}
          badge="Multan · Bosan Rd, Cantt & Marquees"
          title="Nikah Khawan for Shadi Hall &amp; Marquee in Multan"
          description="Book a punctual, MCB &amp; MCM registered Nikah Khawan for your Shadi Hall or Marquee across Bosan Road, Northern Bypass, Multan Cantt, Abdali Road, and DHA Multan."
          imageSrc={VENUE_IMAGES["shadi-hall"]}
          imageAlt="Multan shadi hall and marquee stage decorated for a Nikah ceremony"
          primaryCta={{ label: "Book Hall Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Multan Venues", href: "/traditional-nikah/multan" }}
        />

        {/* 4-Stage Timeline */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Our Nikah Khawan Runs Your Multan Hall Ceremony
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MULTAN_HALL_TIMELINE.map((item) => (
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
              Registered Nikah Khawans for Multan Shadi Halls
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your marquee name, road corridor, and Barat date.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <MultanHallProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Corridors Table + Curfew */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Multan Banquet &amp; Marquee Corridors Covered
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Corridor</th>
                    <th className="px-5 py-3.5 font-semibold">Venue Types</th>
                    <th className="px-5 py-3.5 font-semibold">Planning Note</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {MULTAN_CORRIDORS.map((row) => (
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
                  Pre-drafting the Punjab Nikah Nama 24 hours ahead ensures your ceremony finishes smoothly before 8:45 PM.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Building2 className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Bridal Room Signing + Stage Khutbah</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  Signatures are verified peacefully in the bridal room before the stage Khutbah and Dua over the marquee mic.
                </p>
              </div>
            </div>
          </div>
        </section>

        <AeoSummaryTable
          headingId="multan-hall-summary"
          eyebrow="Multan Shadi Hall Quick Facts"
          title="Key Facts for Multan Banquet & Marquee Nikah"
          directAnswer="For a Shadi Hall or Marquee Nikah in Multan, schedule between 7:45 PM and 8:45 PM ahead of Punjab's 10:00 PM curfew, pre-verify CNICs 24 hours prior on WhatsApp, and register with MCB or MCM Union Councils for NADRA MRC."
          rows={[
            { label: "Recommended Slot", value: "7:45 PM – 8:45 PM (before 10 PM curfew)" },
            { label: "Corridors", value: "Bosan Rd, Northern Bypass, Multan Cantt, Vehari Rd" },
            { label: "Authorities", value: "MCB or Metropolitan Corporation Multan (MCM)" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
          ]}
        />

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Multan Shadi Hall &amp; Marquee Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {MULTAN_HALL_REVIEWS.map((rev) => (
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
              Multan Shadi Hall Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={MULTAN_HALL_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/multan/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Multan</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/multan/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Multan</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/multan/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Multan</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
