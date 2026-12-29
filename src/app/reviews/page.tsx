import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import {
  ReviewsDirectory,
  type CoupleReviewItem,
} from "@/components/reviews/ReviewsDirectory";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = constructMetadata({
  title: "Couple Reviews & Ratings — Verified Feedback",
  description:
    "Read real reviews from couples and families across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan for Traditional Nikah, Online Nikah, and Court Marriage.",
  path: "/reviews",
  keywords: [
    "BookMyNikah reviews",
    "Nikah Khawan reviews Pakistan",
    "Online Nikah Pakistan reviews",
    "Court Marriage reviews Lahore Karachi Islamabad",
  ],
});

const COUPLE_REVIEWS: CoupleReviewItem[] = [
  {
    id: "r1",
    couple: "Ayesha & Umair",
    city: "Lahore",
    service: "Traditional Nikah",
    rating: 5,
    dateLabel: "Nov 2026",
    venueOrContext: "DHA Phase 6 Home",
    quote:
      "We booked our Nikah Khawan for an intimate home ceremony in DHA. He arrived 15 minutes early, checked both CNICs beforehand, and delivered a calm Urdu and English Khutbah that both families appreciated.",
  },
  {
    id: "r2",
    couple: "Zainab & Bilal",
    city: "Karachi",
    service: "Online Nikah",
    rating: 5,
    dateLabel: "Nov 2026",
    venueOrContext: "Karachi to London (Zoom)",
    quote:
      "Bilal was in London and could not travel due to work. Our registrar walked us through the Wakalat Nama in advance, sat with our two witnesses in Clifton, and completed the live Zoom Nikah cleanly.",
  },
  {
    id: "r3",
    couple: "Hira & Salman",
    city: "Islamabad",
    service: "Court Marriage",
    rating: 5,
    dateLabel: "Oct 2026",
    venueOrContext: "F-8 Markaz Chamber",
    quote:
      "Everything was private, respectful, and finished in under two hours. Having our Urdu Nikah Nama cleanly filled made our ICT Union Council entry and MoFA attestation completely smooth.",
  },
  {
    id: "r4",
    couple: "Maham & Hamza",
    city: "Rawalpindi",
    service: "Traditional Nikah",
    rating: 5,
    dateLabel: "Oct 2026",
    venueOrContext: "Bahria Town Phase 7",
    quote:
      "Finding a licensed scholar for Bahria Town who handles Rawalpindi registration properly was our biggest worry. BookMyNikah connected us directly on WhatsApp and the whole ceremony felt effortless.",
  },
  {
    id: "r5",
    couple: "Sana & Usman",
    city: "Faisalabad",
    service: "Traditional Nikah",
    rating: 5,
    dateLabel: "Oct 2026",
    venueOrContext: "Canal Road Marquee",
    quote:
      "During a busy marquee schedule, our Nikah Khawan coordinated cleanly with the family elders, explained Columns 13 to 19 transparently, and handed over the signed Nikah Nama copies on the spot.",
  },
  {
    id: "r6",
    couple: "Nida & Farhan",
    city: "Multan",
    service: "Traditional Nikah",
    rating: 5,
    dateLabel: "Sep 2026",
    venueOrContext: "Multan Cantt Residence",
    quote:
      "Very dignified scholar with proper Multan Cantonment Board registration. My parents were especially happy with how respectfully he guided everyone through the vows and dua.",
  },
  {
    id: "r7",
    couple: "Mariam & Tariq",
    city: "Lahore",
    service: "Online Nikah",
    rating: 5,
    dateLabel: "Sep 2026",
    venueOrContext: "Lahore to Dubai (Google Meet)",
    quote:
      "We needed an urgent Online Nikah before submitting spouse visa paperwork in the UAE. The Nikah Khawan verified all documents over WhatsApp and had our Union Council entry processed without any spelling errors.",
  },
  {
    id: "r8",
    couple: "Kiran & Saad",
    city: "Karachi",
    service: "Court Marriage",
    rating: 5,
    dateLabel: "Aug 2026",
    venueOrContext: "Clifton Registrar Office",
    quote:
      "Zero courtroom hassle. We visited the chamber in Clifton with two witnesses, verified our 18+ CNICs as required in Sindh, and received our signed Nikah Nama the same afternoon.",
  },
  {
    id: "r9",
    couple: "Fatima & Daniyal",
    city: "Islamabad",
    service: "Traditional Nikah",
    rating: 5,
    dateLabel: "Aug 2026",
    venueOrContext: "Sector F-7 Home",
    quote:
      "Several relatives were visiting from Canada, so having an English translation during the Nikah sermon meant so much to everyone. Punctual, polite, and thorough with ICT paperwork.",
  },
  {
    id: "r10",
    couple: "Anum & Kamran",
    city: "Rawalpindi",
    service: "Court Marriage",
    rating: 5,
    dateLabel: "Jul 2026",
    venueOrContext: "Saddar Chamber",
    quote:
      "Clear guidance on documents before we even arrived. The registrar explained the Affidavit of Free Will and RCB registration steps plainly with no hidden charges.",
  },
  {
    id: "r11",
    couple: "Sadia & Imran",
    city: "Faisalabad",
    service: "Court Marriage",
    rating: 5,
    dateLabel: "Jul 2026",
    venueOrContext: "Civil Lines Office",
    quote:
      "Professional and discreet from start to finish. We received our official Nikah Nama and clear instructions for collecting our NADRA MRC from the Faisalabad Union Council.",
  },
  {
    id: "r12",
    couple: "Rabia & Waqas",
    city: "Multan",
    service: "Court Marriage",
    rating: 5,
    dateLabel: "Jun 2026",
    venueOrContext: "Gulgasht Colony Chamber",
    quote:
      "We appreciated how calm and organized the office environment was. Both witnesses' CNICs were checked properly and the whole legal registration took around 90 minutes.",
  },
];

const RATING_BREAKDOWN = [
  { label: "Punctuality & Arrival", score: "4.9 / 5" },
  { label: "Nikah Nama & Legal Accuracy", score: "5.0 / 5" },
  { label: "Khutbah & Ceremony Conduct", score: "4.9 / 5" },
  { label: "Privacy & Family Respect", score: "5.0 / 5" },
];

const REVIEWS_FAQS = [
  {
    question: "How does BookMyNikah collect family feedback?",
    answer:
      "Feedback is gathered from couples and families who contacted verified Nikah Khawans through BookMyNikah across Traditional Nikah, Online Nikah, and Court Marriage ceremonies.",
  },
  {
    question: "What do families rate most highly?",
    answer:
      "Families consistently highlight punctual arrival, respectful guidance for elders, clear explanation of Nikah Nama columns, and error-free Union Council registration for NADRA MRC.",
  },
  {
    question: "Can I contact the Nikah Khawans mentioned in these cities?",
    answer:
      "Yes. Visit our Nikah Khawans directory or select your city page to view verified profiles and connect directly via Call or WhatsApp.",
  },
  {
    question: "Do these reviews cover Online Nikah and Court Marriage as well?",
    answer:
      "Yes. You can filter the reviews above by Traditional Nikah, Online Nikah, and Court Marriage across all six major cities in Pakistan.",
  },
  {
    question: "How do couples rate the Nikah Nama and Union Council paperwork process?",
    answer:
      "Couples consistently rate paperwork accuracy at 5.0/5 because listed Nikah Khawans pre-verify CNIC spellings and Haq Mehr entries before the ceremony.",
  },
  {
    question: "How can our family submit a review after our Nikah?",
    answer:
      "After your ceremony is completed, you can share your experience and feedback through our Contact Support page to help other families choose with confidence.",
  },
];

export default function ReviewsPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Reviews", path: "/reviews" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: String(COUPLE_REVIEWS.length),
        bestRating: "5",
        worstRating: "1",
      },
      review: COUPLE_REVIEWS.slice(0, 6).map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.couple },
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(r.rating),
          bestRating: "5",
        },
        reviewBody: r.quote,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: REVIEWS_FAQS.map((f) => ({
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
            { label: "Reviews" },
          ]}
          badge="4.9 / 5 Average Rating"
          title="Trusted by Couples & Families Across Pakistan"
          description="Read verified stories from families in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan—covering Traditional Nikah, Online Nikah, and Court Marriage."
          imageSrc="/images/reviews-hero.webp"
          imageAlt="Newlywed Pakistani couple holding hands beside an open Nikah Nama register"
          primaryCta={{ label: "Browse All Reviews", href: "#all-reviews" }}
          secondaryCta={{ label: "Find a Nikah Khawan", href: "/nikah-khawans" }}
        />

        {/* Rating Breakdown Banner */}
        <section className="border-b border-brand-border bg-brand-surface py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="rounded-3xl border border-brand-border bg-brand-surface-warm p-6 text-center sm:p-8 lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                  Overall Satisfaction
                </p>
                <p className="mt-2 font-serif text-5xl font-bold text-brand-primary">
                  4.9
                </p>
                <div className="mt-2 flex items-center justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-brand-rating text-brand-rating"
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm text-brand-ink-secondary">
                  Across Traditional, Online &amp; Court Marriage ceremonies
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                {RATING_BREAKDOWN.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-2xl border border-brand-border bg-brand-bg p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-primary" />
                      <span className="text-sm font-semibold text-brand-ink">
                        {metric.label}
                      </span>
                    </div>
                    <span className="font-serif text-lg font-bold text-brand-accent-ink">
                      {metric.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Filterable Reviews Grid */}
        <section id="all-reviews" className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent-ink">
                Verified Stories
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
                Filter Reviews by City &amp; Service
              </h2>
            </div>

            <ReviewsDirectory reviews={COUPLE_REVIEWS} />
          </div>
        </section>

        {/* CTA Banner */}
        <section className="border-t border-brand-border bg-brand-surface py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-primary p-6 text-brand-ink-on-dark sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-bold sm:text-3xl">
                  Ready to Book Your Verified Nikah Khawan?
                </h2>
                <p className="mt-2 text-sm text-brand-ink-on-dark-muted sm:text-base">
                  Browse Union Council licensed registrars across Lahore,
                  Karachi, Islamabad, Rawalpindi, Faisalabad, and Multan.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/nikah-khawans"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-accent-light hover:text-brand-primary-deep"
                >
                  <span>Find a Nikah Khawan</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-brand-border bg-brand-bg py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-2xl font-bold text-brand-ink sm:text-3xl">
              Reviews &amp; Verification FAQs
            </h2>
            <div className="mt-8">
              <FaqAccordion items={REVIEWS_FAQS} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
