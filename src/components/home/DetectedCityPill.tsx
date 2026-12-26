"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { CITY_IMAGE_MAP, fetchDetectedCity } from "@/lib/geo-city";

export function DetectedCityPill() {
  const [city, setCity] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchDetectedCity().then((detected) => {
      if (active && detected) {
        setCity(detected);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (!city || dismissed) return null;

  const imageSrc = CITY_IMAGE_MAP[city];
  if (!imageSrc) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 sm:bottom-5">
      <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/95 py-1.5 pl-1.5 pr-2.5 shadow-xl backdrop-blur-sm">
        <Link
          href={`/${city.toLowerCase()}`}
          className="group flex items-center gap-2.5 pr-1"
        >
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-brand-accent/60 bg-brand-primary-deep">
            <Image
              src={imageSrc}
              alt={`${city} city`}
              fill
              unoptimized
              sizes="32px"
              className="object-cover"
            />
          </span>
          <span className="whitespace-nowrap text-xs font-semibold text-brand-ink transition-colors group-hover:text-brand-primary sm:text-sm">
            Services in <span className="text-brand-primary">{city}</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-accent-ink transition-transform group-hover:translate-x-0.5" />
        </Link>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss city suggestion"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-brand-ink-muted transition-colors hover:bg-brand-surface-warm hover:text-brand-ink"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
