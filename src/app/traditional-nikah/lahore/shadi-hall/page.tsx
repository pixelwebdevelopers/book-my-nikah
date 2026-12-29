import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Clock, ShieldCheck } from "lucide-react";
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
  title: "Nikah Khawan for Shadi Hall in Lahore — Marquee & Farmhouse Nikah",
  description:
    "Book a punctual, registered Nikah Khawan & Qazi for your Shadi Hall, Marquee, or Farmhouse in Lahore (Bedian Road, Raiwind Road, Canal Bank, Gulberg, DHA, Johar Town) with official MCL or LCB registration.",
  path: "/traditional-nikah/lahore/shadi-hall",
  keywords: [
    "Nikah Khawan for Shadi Hall in Lahore",
    "Nikah Khawan for Marquee Lahore",
    "Bedian Road Farmhouse Nikah Khawan",
    "Raiwind Road Marquee Qazi Lahore",
    "Barat Nikah Khawan in Lahore",
  ],
});

const LAHORE_MARQUEE_TIMELINE = [
  {
    step: "01",
    title: "24h WhatsApp Nikah Nama Drafting",
    detail: "Send CNIC copies and Haq Mehr / Columns 13–19 decisions a day before the Barat so zero handwriting mistakes happen at the marquee.",
  },
  {
    step: "02",
    title: "Punctual Farmhouse / Hall Arrival",
    detail: "Our Lahore Nikah Khawan arrives 20–25 minutes before your slot—factoring in Bedian Road, Canal Bank, or Raiwind Road wedding traffic.",
  },
  {
    step: "03",
    title: "Quiet Bridal Room Signing + Stage Khutbah",
    detail: "Verify all signatures peacefully in the bridal suite first, then conduct the Khutbah, Ijab-o-Qubool, and Dua on the main marquee mic.",
  },
  {
    step: "04",
    title: "Pre-10 PM Completion & MCL/LCB Entry",
    detail: "Ceremony finishes smoothly ahead of Punjab's 10:00 PM marriage hall curfew, with stamped Nikah Nama copies handed over immediately.",
  },
];

const LAHORE_HALL_CORRIDORS = [
  {
    corridor: "Bedian Road & DHA Phase 6/8",
    venues: "Luxury farmhouses, marquee lawns & DHA club halls",
    note: "Allow 30 min Ring Road / Bedian buffer during winter wedding season",
    authority: "LCB / Walton Cantt / MCL",
  },
  {
    corridor: "Raiwind Road & Bahria Town",
    venues: "Large multi-marquee complexes & resort lawns",
    note: "Confirm exact hall/gate number on WhatsApp on the event day",
    authority: "MCL / District Lahore UC",
  },
  {
    corridor: "Canal Bank, Gulberg & Mall Road",
    venues: "Five-star hotel ballrooms & heritage banquet halls",
    note: "Coordinate bridal room access & cordless mics with event manager",
    authority: "MCL Union Council",
  },
  {
    corridor: "Johar Town, Pine Avenue & Thokar",
    venues: "Family shadi halls & outdoor wedding marquees",
    note: "Best scheduled at 8:00 PM–8:45 PM before dinner service",
    authority: "MCL Union Council",
  },
];

const LAHORE_HALL_REVIEWS = [
  {
    couple: "Zainab & Farhan",
    area: "Bedian Road Farmhouse, Lahore",
    quote:
      "Even with heavy weekend traffic near DHA Phase 6, Maulana sahib arrived 20 minutes early. Signing in the bridal room before going on stage kept everything stress-free.",
  },
  {
    couple: "Haris & Noor",
    area: "Canal Bank Marquee, Lahore",
    quote:
      "Our marquee schedule ran tight with the 10 PM Punjab curfew, yet our Nikah Khawan conducted a warm Urdu-English Khutbah and completed all paperwork smoothly.",
  },
  {
    couple: "Taimoor & Sana",
    area: "Raiwind Road Marquee, Lahore",
    quote:
      "No confusion at all—CNICs were pre-checked on WhatsApp a day before, so we got our stamped Nikah Nama right after the ceremony.",
  },
];

const LAHORE_HALL_FAQS = [
  {
    question: "How do we schedule a Nikah Khawan around Lahore's 10:00 PM marriage hall curfew?",
    answer:
      "Under Punjab's Marriage Functions regulations, halls close at 10:00 PM. We recommend scheduling the Nikah between 7:45 PM and 8:45 PM so there is plenty of time for Ijab-o-Qubool, dinner, and Rukhsati.",
  },
  {
    question: "Do your Lahore Nikah Khawans travel to Bedian Road farmhouses and Raiwind Road marquees?",
    answer:
      "Yes. Our registered Lahore Nikah Khawans cover Bedian Road farmhouses, Raiwind Road marquees, DHA clubs, Gulberg/Canal Bank hotels, and Johar Town / Pine Avenue halls.",
  },
  {
    question: "Should we sign the Punjab Nikah Nama on stage or in the bridal room?",
    answer:
      "We strongly recommend completing CNIC checks and signatures in the quiet bridal/VIP room before dinner, then holding the Khutbah, Ijab-o-Qubool, and Dua on the main stage.",
  },
  {
    question: "What if the Barat arrives late due to Canal Bank or Ring Road traffic?",
    answer:
      "Keep your Nikah Khawan updated on WhatsApp. We build buffer time between evening bookings so reasonable Barat delays are handled smoothly.",
  },
  {
    question: "Do we need to arrange sound/mics at the Lahore shadi hall?",
    answer:
      "Yes—ask your hall coordinator to keep two working cordless microphones at the Nikah partition (pardah) so both sides hear the Ijab-o-Qubool clearly.",
  },
  {
    question: "Can the Nikah Khawan deliver the Khutbah in both Urdu and English?",
    answer:
      "Yes. Bilingual Urdu and English Nikah Khawans are available across Lahore—just mention this when messaging on WhatsApp.",
  },
  {
    question: "Is a Shadi Hall Nikah in Lahore registered for NADRA MRC?",
    answer:
      "Yes. Our licensed Nikah Khawan enters the signed Punjab Nikah Nama in the relevant MCL, LCB, or Walton Cantonment register for your computerized NADRA MRC.",
  },
  {
    question: "How far in advance should we book for November–February or Eid wedding seasons in Lahore?",
    answer:
      "Peak winter and post-Eid weekends in Lahore fill up quickly—booking 7 to 14 days in advance is ideal.",
  },
];

async function LahoreHallProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Lahore");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Lahore"
      hideCityFilter
    />
  );
}

export default function LahoreShadiHallNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Lahore", path: "/traditional-nikah/lahore" },
      { name: "Shadi Hall", path: "/traditional-nikah/lahore/shadi-hall" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Shadi Hall in Lahore",
      serviceType: "Shadi Hall & Marquee Nikah Service",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Lahore" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LAHORE_HALL_FAQS.map((f) => ({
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
            { label: "Lahore", href: "/traditional-nikah/lahore" },
            { label: "Shadi Hall / Marquee" },
          ]}
          badge="Lahore · Marquees, Halls & Farmhouses"
          title="Nikah Khawan for Shadi Hall &amp; Marquee in Lahore"
          description="Book a punctual, MCL &amp; LCB registered Nikah Khawan for your Shadi Hall, Marquee, or Farmhouse ceremony across Bedian Road, Raiwind Road, Canal Bank, Gulberg, DHA, and Johar Town."
          imageSrc={VENUE_IMAGES["shadi-hall"]}
          imageAlt="Luxury Lahore shadi hall and marquee stage prepared for a Nikah ceremony"
          primaryCta={{ label: "Book Hall Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Lahore Venues", href: "/traditional-nikah/lahore" }}
        />

        {/* 4-Stage Execution Timeline */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Our Nikah Khawan Runs Your Lahore Marquee Ceremony
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LAHORE_MARQUEE_TIMELINE.map((item) => (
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
              Registered Nikah Khawans for Lahore Shadi Halls &amp; Farmhouses
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your marquee name, road corridor, and Barat date to reserve your slot.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <LahoreHallProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Lahore Marquee Corridors + Punjab Curfew Note */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Lahore Banquet &amp; Farmhouse Corridors Covered
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-surface-warm text-xs uppercase tracking-wider text-brand-ink-secondary">
                    <th className="px-5 py-3.5 font-semibold">Lahore Corridor</th>
                    <th className="px-5 py-3.5 font-semibold">Venue Types</th>
                    <th className="px-5 py-3.5 font-semibold">Local Logistics Note</th>
                    <th className="px-5 py-3.5 font-semibold">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {LAHORE_HALL_CORRIDORS.map((row) => (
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
                  <h3 className="font-serif text-lg font-bold">Punjab 10:00 PM Hall Curfew Compliance</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  Because Lahore marquees strictly enforce the 10:00 PM Punjab closing rule, pre-checking CNICs a day earlier ensures your Nikah finishes cleanly by 8:45 PM with ample time for dinner and Rukhsati.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary">
                  <Building2 className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-bold">Bridal Room Signing vs. Stage Announcement</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-secondary">
                  In 500+ guest Lahore marquees, completing signatures in the bridal room prevents ink/column errors, followed by a clear microphone Khutbah and Dua on the main stage.
                </p>
              </div>
            </div>
          </div>
        </section>

        <AeoSummaryTable
          headingId="lahore-hall-summary"
          eyebrow="Lahore Shadi Hall Quick Facts"
          title="Key Facts for Lahore Banquet & Marquee Nikah"
          directAnswer="For a Shadi Hall or Farmhouse Nikah in Lahore, pre-draft your Punjab Nikah Nama 24 hours in advance, schedule the ceremony between 7:45 PM and 8:45 PM ahead of Punjab's 10:00 PM curfew, and sign in a quiet bridal room before the stage Khutbah."
          rows={[
            { label: "Recommended Slot", value: "7:45 PM – 8:45 PM (ahead of 10 PM Punjab curfew)" },
            { label: "Areas Covered", value: "Bedian Road, Raiwind Road, Canal Bank, Gulberg, DHA" },
            { label: "Registration", value: "MCL Union Council, LCB, or Walton Cantonment" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
          ]}
        />

        {/* Lahore Shadi Hall Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Lahore Shadi Hall &amp; Farmhouse Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {LAHORE_HALL_REVIEWS.map((rev) => (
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
              Lahore Shadi Hall Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={LAHORE_HALL_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/lahore/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/lahore/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/lahore/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Lahore</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
