"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export interface CityCardItem {
  name: string;
  href: string;
  image: string;
  alt: string;
}

interface HomepageCitiesSliderProps {
  cities: CityCardItem[];
}

export function HomepageCitiesSlider({ cities }: HomepageCitiesSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCards(direction: "prev" | "next") {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <div className="relative flex-1 min-w-0">
      {/* Desktop/Tablet Slider Controls */}
      <div className="mb-3 hidden items-center justify-end gap-2 sm:flex">
        <button
          type="button"
          onClick={() => scrollByCards("prev")}
          aria-label="Previous cities"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-primary-hover bg-brand-primary-deep text-brand-ink-on-dark transition-colors hover:border-brand-accent-light hover:text-brand-accent-light"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCards("next")}
          aria-label="Next cities"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-primary-hover bg-brand-primary-deep text-brand-ink-on-dark transition-colors hover:border-brand-accent-light hover:text-brand-accent-light"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Horizontal Slider Track (4 visible on desktop, peeking on mobile) */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cities.map((city) => (
          <Link
            key={city.name}
            href={city.href}
            className="group relative aspect-[4/4.3] w-[44%] shrink-0 snap-start overflow-hidden rounded-2xl border border-brand-primary-hover bg-brand-primary-deep sm:w-[23.5%]"
          >
            <Image
              src={city.image}
              alt={city.alt}
              fill
              unoptimized
              sizes="(max-width: 640px) 44vw, (max-width: 1024px) 24vw, 180px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c261a]/95 via-[#0c261a]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3 text-center">
              <div className="inline-flex items-center justify-center gap-1 text-sm font-semibold text-brand-ink-on-dark">
                <MapPin className="h-3.5 w-3.5 text-brand-accent-light" />
                <span>{city.name}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
