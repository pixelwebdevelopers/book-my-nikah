"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

export interface TestimonialItem {
  id: string;
  couple: string;
  city: string;
  service: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS_ROW_1: TestimonialItem[] = [
  {
    id: "t1",
    couple: "Hamza & Mahnoor",
    city: "Lahore",
    service: "Traditional Nikah",
    rating: 5,
    quote:
      "We needed a licensed Nikah Khwan in DHA Phase 5 on short notice. Everything was arranged in one call and the Nikah Nama was handed over properly stamped.",
  },
  {
    id: "t2",
    couple: "Bilal & Sadia",
    city: "Karachi",
    service: "Online Nikah",
    rating: 5,
    quote:
      "My husband was in Dubai and our families were in Clifton. The scholar guided both sides patiently over video and completed every witness requirement calmly.",
  },
  {
    id: "t3",
    couple: "Usman & Hira",
    city: "Islamabad",
    service: "Court Marriage",
    rating: 5,
    quote:
      "We were confused about Union Council and court paperwork. Having someone explain the exact documents before our appointment saved us multiple trips.",
  },
  {
    id: "t4",
    couple: "Zainab & Farhan",
    city: "Rawalpindi",
    service: "Traditional Nikah",
    rating: 5,
    quote:
      "Very respectful and punctual. Maulana sahib arrived at our Bahria Town venue 20 minutes early and kept the khutbah clear for both elders and younger guests.",
  },
  {
    id: "t5",
    couple: "Taimoor & Ayesha",
    city: "Faisalabad",
    service: "Traditional Nikah",
    rating: 5,
    quote:
      "Instead of asking around for phone numbers, we compared two registrars in Peoples Colony and booked directly on WhatsApp within ten minutes.",
  },
  {
    id: "t6",
    couple: "Salman & Maryam",
    city: "Multan",
    service: "Traditional Nikah",
    rating: 5,
    quote:
      "Clean, straightforward experience. No hidden charges—the fee discussed on the phone was exactly what we paid after the ceremony.",
  },
  {
    id: "t7",
    couple: "Saad & Fatima",
    city: "Lahore",
    service: "Online Nikah",
    rating: 5,
    quote:
      "My parents wanted the English and Urdu translation during the Nikah. Qari sahib recited beautifully and made the whole family feel at ease.",
  },
];

export const TESTIMONIALS_ROW_2: TestimonialItem[] = [
  {
    id: "t8",
    couple: "Daniyal & Nimra",
    city: "Karachi",
    service: "Court Marriage",
    rating: 5,
    quote:
      "Professional from the first message. They double-checked our CNIC copies and witness details a day earlier so the registration took less than an hour.",
  },
  {
    id: "t9",
    couple: "Rizwan & Amna",
    city: "Islamabad",
    service: "Traditional Nikah",
    rating: 5,
    quote:
      "We booked for a small home Nikah in F-7. Knowing the registrar was verified with a real Union Council license gave both families peace of mind.",
  },
  {
    id: "t10",
    couple: "Fawad & Iqra",
    city: "Rawalpindi",
    service: "Online Nikah",
    rating: 5,
    quote:
      "Our relatives in the UK joined the ceremony seamlessly. The Nikah Nama was couriered to our Rawalpindi address the very next day.",
  },
  {
    id: "t11",
    couple: "Waqas & Sana",
    city: "Faisalabad",
    service: "Court Marriage",
    rating: 5,
    quote:
      "Honest guidance and zero delays. We spoke directly with the Nikah Khwan on WhatsApp and everything went smoothly at the court.",
  },
  {
    id: "t12",
    couple: "Omer & Kinza",
    city: "Multan",
    service: "Online Nikah",
    rating: 5,
    quote:
      "Simple process when you live abroad and want a proper Shariah-compliant Nikah with family in Multan. Grateful for how smooth it was.",
  },
  {
    id: "t13",
    couple: "Haris & Noor",
    city: "Lahore",
    service: "Traditional Nikah",
    rating: 5,
    quote:
      "Our marquee event was running behind schedule, yet Mufti sahib stayed patient and conducted the ceremony with warmth and dignity.",
  },
  {
    id: "t14",
    couple: "Kamran & Areeba",
    city: "Karachi",
    service: "Traditional Nikah",
    rating: 5,
    quote:
      "Used Book My Nikah for my brother's Nikah in Gulshan-e-Iqbal. Direct contact, clear communication, and properly registered documents.",
  },
];

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <figure className="flex w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-brand-border bg-brand-surface p-5 shadow-xs sm:w-[340px]">
      <div>
        <div
          className="flex items-center gap-0.5"
          aria-label={`${item.rating} out of 5 stars`}
        >
          {Array.from({ length: item.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="h-3.5 w-3.5 fill-brand-rating text-brand-rating"
            />
          ))}
        </div>

        <blockquote className="mt-3 text-sm leading-relaxed text-brand-ink-secondary">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <figcaption className="mt-4 flex items-center justify-between gap-2 border-t border-brand-border pt-3 text-xs">
        <div>
          <span className="block font-semibold text-brand-ink">
            {item.couple}
          </span>
          <span className="text-[11px] text-brand-ink-muted">{item.city}</span>
        </div>
        <span className="rounded-full bg-brand-primary-soft px-2.5 py-0.5 text-[11px] font-medium text-brand-primary">
          {item.service}
        </span>
      </figcaption>
    </figure>
  );
}

export function TestimonialsMarquee() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const row1Items = mounted
    ? [...TESTIMONIALS_ROW_1, ...TESTIMONIALS_ROW_1]
    : TESTIMONIALS_ROW_1;
  const row2Items = mounted
    ? [...TESTIMONIALS_ROW_2, ...TESTIMONIALS_ROW_2]
    : TESTIMONIALS_ROW_2;

  return (
    <div className="relative overflow-hidden">
      {/* Soft Edge Fade Masks spanning full height of both rows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-20 w-12 bg-gradient-to-r from-brand-surface-warm to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 top-0 z-20 w-12 bg-gradient-to-l from-brand-surface-warm to-transparent sm:w-28"
      />

      <div className="space-y-5">
        {/* Row 1: Moving Right-to-Left */}
        <div className="flex w-max gap-4 hover:[animation-play-state:paused] animate-marquee-left sm:gap-5">
          {row1Items.map((item, idx) => (
            <TestimonialCard key={`r1-${item.id}-${idx}`} item={item} />
          ))}
        </div>

        {/* Row 2: Moving Left-to-Right */}
        <div className="flex w-max gap-4 hover:[animation-play-state:paused] animate-marquee-right sm:gap-5">
          {row2Items.map((item, idx) => (
            <TestimonialCard key={`r2-${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
