"use client";

import { useState } from "react";
import { CheckCircle2, MapPin, Star } from "lucide-react";

export interface CoupleReviewItem {
  id: string;
  couple: string;
  city: string;
  service: "Traditional Nikah" | "Online Nikah" | "Court Marriage";
  rating: number;
  dateLabel: string;
  venueOrContext: string;
  quote: string;
}

const CITIES = [
  "ALL",
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
];

const SERVICES: Array<"ALL" | CoupleReviewItem["service"]> = [
  "ALL",
  "Traditional Nikah",
  "Online Nikah",
  "Court Marriage",
];

interface ReviewsDirectoryProps {
  reviews: CoupleReviewItem[];
}

export function ReviewsDirectory({ reviews }: ReviewsDirectoryProps) {
  const [selectedCity, setSelectedCity] = useState("ALL");
  const [selectedService, setSelectedService] = useState<
    "ALL" | CoupleReviewItem["service"]
  >("ALL");

  const filtered = reviews.filter((r) => {
    const cityOk = selectedCity === "ALL" || r.city === selectedCity;
    const serviceOk =
      selectedService === "ALL" || r.service === selectedService;
    return cityOk && serviceOk;
  });

  return (
    <div>
      {/* Filter Bar */}
      <div className="space-y-4 rounded-2xl border border-brand-border bg-brand-surface p-4 shadow-xs sm:p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
            Filter by Service
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SERVICES.map((svc) => (
              <button
                key={svc}
                type="button"
                onClick={() => setSelectedService(svc)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedService === svc
                    ? "bg-brand-primary text-brand-ink-on-dark"
                    : "border border-brand-border bg-brand-bg text-brand-ink-secondary hover:border-brand-accent hover:text-brand-ink"
                }`}
              >
                {svc === "ALL" ? "All Services" : svc}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-brand-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
            Filter by City
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {CITIES.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedCity === city
                    ? "bg-brand-primary text-brand-ink-on-dark"
                    : "border border-brand-border bg-brand-bg text-brand-ink-secondary hover:border-brand-accent hover:text-brand-ink"
                }`}
              >
                {city === "ALL" ? "All Cities" : city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="mt-6 text-xs text-brand-ink-muted sm:text-sm">
        Showing <strong className="text-brand-ink">{filtered.length}</strong>{" "}
        verified family reviews
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-brand-border bg-brand-surface p-8 text-center text-sm text-brand-ink-secondary">
          No reviews match that combination yet. Try selecting &ldquo;All
          Cities&rdquo; or &ldquo;All Services&rdquo;.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-xs transition-all hover:border-brand-accent/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-brand-rating text-brand-rating"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-brand-surface-warm px-2.5 py-0.5 text-[11px] font-semibold text-brand-accent-ink">
                    {item.service}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-brand-ink-secondary">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-brand-border pt-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif text-base font-bold text-brand-ink">
                    {item.couple}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-primary">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-whatsapp" />
                    Verified
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs text-brand-ink-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-brand-accent-ink" />
                    {item.city} · {item.venueOrContext}
                  </span>
                  <span>{item.dateLabel}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
