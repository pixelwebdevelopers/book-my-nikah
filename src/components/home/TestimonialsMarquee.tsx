"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import {
  TESTIMONIALS_ROW_1,
  TESTIMONIALS_ROW_2,
  type TestimonialItem,
} from "@/data/testimonials";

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
