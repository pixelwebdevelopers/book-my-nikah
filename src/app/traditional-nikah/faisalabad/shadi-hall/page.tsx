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
  title: "Nikah Khawan for Shadi Hall in Faisalabad — Canal Rd, Susan Rd & Marquee",
  description:
    "Book a punctual, MCF-registered Nikah Khawan for your Shadi Hall or Marquee in Faisalabad (Canal Road, Susan Road, Jaranwala Road, Satiana Road, Sargodha Road, D Ground) with official registration.",
  path: "/traditional-nikah/faisalabad/shadi-hall",
  keywords: [
    "Nikah Khawan for Shadi Hall in Faisalabad",
    "Canal Road Marquee Nikah Khawan Faisalabad",
    "Susan Road Shadi Hall Qazi Faisalabad",
    "Jaranwala Road Marquee Nikah Faisalabad",
    "Barat Nikah Khawan Faisalabad",
  ],
});

const FAISALABAD_HALL_TIMELINE = [
  {
    step: "01",
    title: "24h WhatsApp CNIC Pre-Check",
    detail: "Share CNICs and Haq Mehr / Columns 13–19 decisions a day before the Barat so the Punjab Nikah Nama is drafted error-free.",
  },
  {
    step: "02",
    title: "Early Marquee Arrival",
    detail: "Our Faisalabad Nikah Khawan arrives 20 minutes early across Canal Road, Susan Road, Jaranwala Road, or Satiana Road halls.",
  },
  {
    step: "03",
    title: "Bridal Room Signing + Stage Khutbah",
    detail: "Verify signatures peacefully in the bridal room, followed by the Khutbah, Ijab-o-Qubool, and Dua on the main marquee mic.",
  },
  {
    step: "04",
    title: "Pre-10 PM Finish & MCF Entry",
    detail: "Ceremony completes ahead of Punjab's 10:00 PM curfew with stamped Nikah Nama copies handed over immediately.",
  },
];

const FAISALABAD_CORRIDORS = [
  {
    corridor: "Canal Road & Eden Valley",
    venues: "Grand luxury marquees, lawns & resort banquet halls",
    note: "Allow 20 min Canal Road buffer on weekend evenings",
    authority: "MCF / District Council UC",
  },
  {
    corridor: "Susan Road & Madina Town",
    venues: "Central family shadi halls & boutique banquets",
    note: "Confirm exact hall floor & bridal room access beforehand",
    authority: "Municipal Corporation Faisalabad (MCF)",
  },
  {
    corridor: "Jaranwala Road & Satiana Road",
    venues: "Large multi-hall marquees & outdoor wedding lawns",
    note: "Schedule Nikah 30 mins before dinner service opens",
    authority: "MCF Union Council",
  },
  {
    corridor: "Sargodha Road & Civil Lines",
    venues: "Club lawns, city banquets & hotel halls",
    note: "Coordinate cordless mics at Nikah partition with hall manager",
    authority: "MCF Union Council",
  },
];

const FAISALABAD_HALL_REVIEWS = [
  {
    couple: "Usman & Mahnoor",
    area: "Canal Road Marquee, Faisalabad",
    quote:
      "Very punctual and calm. Everything wrapped up smoothly before 8:45 PM so dinner and Rukhsati ran right on time.",
  },
  {
    couple: "Salman & Iqra",
    area: "Susan Road Hall, Faisalabad",
    quote:
      "Signing in the bridal room first saved us from stage crowding and mistakes. Highly recommended.",
  },
  {
    couple: "Hamza & Ayesha",
    area: "Satiana Road Marquee, Faisalabad",
    quote:
      "Clear communication on WhatsApp, transparent fee, and our NADRA MRC was ready in 5 days.",
  },
];

const FAISALABAD_HALL_FAQS = [
  {
    question: "How do we schedule around Punjab's 10:00 PM hall curfew in Faisalabad?",
    answer:
      "Faisalabad marquees enforce the 10:00 PM Punjab closing rule. Scheduling your Nikah between 7:45 PM and 8:45 PM ensures a relaxed ceremony before dinner.",
  },
  {
    question: "Do your Nikah Khawans cover Canal Road, Jaranwala Road, and Satiana Road marquees?",
    answer:
      "Yes. Our registered Faisalabad Nikah Khawans cover Canal Road, Susan Road, Jaranwala Road, Satiana Road, Sargodha Road, D Ground, and Peoples Colony.",
  },
  {
    question: "Should we sign the Nikah Nama in the bridal room or on stage?",
    answer:
      "Signing in the quiet bridal/VIP room prevents background noise errors, while the Khutbah, Ijab-o-Qubool, and Dua can still be announced on stage.",
  },
  {
    question: "What if the Barat is delayed by weekend traffic?",
    answer:
      "Keep your Nikah Khawan updated on WhatsApp. We build buffer time between evening bookings to accommodate reasonable Barat delays.",
  },
  {
    question: "Do we need cordless microphones at the Faisalabad shadi hall?",
    answer:
      "Yes—ask your hall coordinator to keep two cordless microphones ready at the Nikah partition.",
  },
  {
    question: "Is a Shadi Hall Nikah in Faisalabad valid for NADRA MRC?",
    answer:
      "Yes. Entered in the MCF or District Union Council register, your NADRA MRC is typically issued within 3 to 7 working days.",
  },
  {
    question: "Can we request a bilingual Urdu and English Khutbah?",
    answer:
      "Yes—mention your language preference on WhatsApp when booking.",
  },
  {
    question: "How early should we book for weekend Barat dates in Faisalabad?",
    answer:
      "Booking 7 to 10 days ahead is recommended for peak winter and weekend evening slots.",
  },
];

async function FaisalabadHallProviders() {
  const providers = await getProvidersByService("TRADITIONAL_NIKAH", "Faisalabad");
  return (
    <ServiceProvidersList
      providers={providers}
      serviceType="TRADITIONAL_NIKAH"
      initialCity="Faisalabad"
      hideCityFilter
    />
  );
}

export default function FaisalabadShadiHallNikahPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Traditional Nikah", path: "/traditional-nikah" },
      { name: "Faisalabad", path: "/traditional-nikah/faisalabad" },
      { name: "Shadi Hall", path: "/traditional-nikah/faisalabad/shadi-hall" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Nikah Khawan for Shadi Hall in Faisalabad",
      serviceType: "Shadi Hall & Marquee Nikah Service",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      areaServed: { "@type": "City", name: "Faisalabad" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAISALABAD_HALL_FAQS.map((f) => ({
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
            { label: "Faisalabad", href: "/traditional-nikah/faisalabad" },
            { label: "Shadi Hall / Marquee" },
          ]}
          badge="Faisalabad · Canal Rd, Susan Rd & Marquees"
          title="Nikah Khawan for Shadi Hall &amp; Marquee in Faisalabad"
          description="Book a punctual, MCF-registered Nikah Khawan for your Shadi Hall or Marquee across Canal Road, Susan Road, Jaranwala Road, Satiana Road, Sargodha Road, and D Ground."
          imageSrc={VENUE_IMAGES["shadi-hall"]}
          imageAlt="Faisalabad shadi hall and marquee stage decorated for a Nikah ceremony"
          primaryCta={{ label: "Book Hall Nikah Khawan", href: "#providers" }}
          secondaryCta={{ label: "All Faisalabad Venues", href: "/traditional-nikah/faisalabad" }}
        />

        {/* 4-Stage Timeline */}
        <section className="border-t border-brand-border bg-brand-surface-warm py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              How Our Nikah Khawan Runs Your Faisalabad Hall Ceremony
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FAISALABAD_HALL_TIMELINE.map((item) => (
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
              Registered Nikah Khawans for Faisalabad Shadi Halls
            </h2>
            <p className="mt-2 text-sm text-brand-ink-secondary">
              Message on WhatsApp with your marquee name, road corridor, and Barat date.
            </p>
            <div className="mt-8">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brand-bg" />}>
                <FaisalabadHallProviders />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Corridors Table + Curfew */}
        <section className="border-t border-brand-border bg-brand-bg py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Faisalabad Banquet &amp; Marquee Corridors Covered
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
                  {FAISALABAD_CORRIDORS.map((row) => (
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
          headingId="faisalabad-hall-summary"
          eyebrow="Faisalabad Shadi Hall Quick Facts"
          title="Key Facts for Faisalabad Banquet & Marquee Nikah"
          directAnswer="For a Shadi Hall or Marquee Nikah in Faisalabad, schedule between 7:45 PM and 8:45 PM ahead of Punjab's 10:00 PM curfew, pre-verify CNICs 24 hours prior on WhatsApp, and register with MCF Union Councils for NADRA MRC."
          rows={[
            { label: "Recommended Slot", value: "7:45 PM – 8:45 PM (before 10 PM curfew)" },
            { label: "Corridors", value: "Canal Rd, Susan Rd, Jaranwala Rd, Satiana Rd" },
            { label: "Authority", value: "Municipal Corporation Faisalabad (MCF) UC" },
            { label: "Witnesses", value: "2 adult Muslim witnesses with original CNICs" },
          ]}
        />

        {/* Reviews */}
        <section className="border-t border-brand-border bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Faisalabad Shadi Hall &amp; Marquee Reviews
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {FAISALABAD_HALL_REVIEWS.map((rev) => (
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
              Faisalabad Shadi Hall Nikah FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={FAISALABAD_HALL_FAQS} />
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/traditional-nikah/faisalabad/mosque" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Masjid Nikah in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/faisalabad/home" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Nikah at Home in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/traditional-nikah/faisalabad/registrar-office" className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-accent">
                <span>Registrar Office in Faisalabad</span><ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
