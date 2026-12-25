"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, MapPin } from "lucide-react";
import { TrackedContactButtons } from "@/components/home/TrackedContactButtons";
import type { PublicNikahKhwan } from "@/lib/services-data";
import type { ServiceTypeKey } from "@/lib/nikah-khwan";

const TARGET_CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
];

interface ServiceProvidersListProps {
  providers: PublicNikahKhwan[];
  serviceType: ServiceTypeKey;
  initialCity?: string;
  hideCityFilter?: boolean;
}

export function ServiceProvidersList({
  providers,
  serviceType,
  initialCity = "ALL",
  hideCityFilter = false,
}: ServiceProvidersListProps) {
  const [selectedCity, setSelectedCity] = useState(initialCity);

  const filtered =
    selectedCity === "ALL"
      ? providers
      : providers.filter(
          (p) => p.city.toLowerCase() === selectedCity.toLowerCase()
        );

  return (
    <div>
      {/* City Filter Chips */}
      {!hideCityFilter ? (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCity("ALL")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              selectedCity === "ALL"
                ? "bg-brand-primary text-brand-ink-on-dark"
                : "border border-brand-border bg-brand-surface text-brand-ink-secondary hover:border-brand-accent hover:text-brand-ink"
            }`}
          >
            All Cities ({providers.length})
          </button>
          {TARGET_CITIES.map((city) => {
            const count = providers.filter(
              (p) => p.city.toLowerCase() === city.toLowerCase()
            ).length;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedCity === city
                    ? "bg-brand-primary text-brand-ink-on-dark"
                    : "border border-brand-border bg-brand-surface text-brand-ink-secondary hover:border-brand-accent hover:text-brand-ink"
                }`}
              >
                {city}
                {count > 0 ? ` (${count})` : ""}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Providers Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface p-8 text-center text-sm text-brand-ink-secondary">
          {hideCityFilter
            ? `No verified Nikah Khwans are currently listed for ${selectedCity} under this service.`
            : `No verified Nikah Khwans listed for ${selectedCity} under this service yet. Try selecting "All Cities" above.`}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {filtered.map((nk) => {
            const matchedService = nk.services.find(
              (s) => s.serviceType === serviceType
            );
            return (
              <article
                key={nk.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-lg"
              >
                <div className="relative h-36 w-full overflow-hidden bg-brand-surface-warm sm:h-52">
                  {nk.avatarUrl ? (
                    <Image
                      src={nk.avatarUrl}
                      alt={`${nk.name} — Nikah Khwan in ${nk.city}`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-brand-primary">
                      {nk.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-brand-surface/95 px-2.5 py-0.5 text-[10px] font-semibold text-brand-primary shadow-xs sm:right-3 sm:top-3 sm:py-1 sm:text-[11px]">
                    <MapPin
                      size={12}
                      className="h-3 w-3 text-brand-accent sm:h-3.5 sm:w-3.5"
                    />
                    <span>{nk.city}</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                  <div>
                    <h3 className="font-serif text-sm font-bold leading-snug text-brand-ink sm:text-lg">
                      {nk.name}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1 text-[11px] text-brand-ink-secondary sm:text-xs">
                      {nk.isVerified ? (
                        <span className="inline-flex items-center gap-1 font-medium text-brand-primary">
                          <CheckCircle2
                            size={12}
                            className="h-3 w-3 shrink-0 text-brand-whatsapp sm:h-3.5 sm:w-3.5"
                          />
                          <span>Verified</span>
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="tabular-nums">
                        {nk.experienceYears}+ yrs exp
                      </span>
                    </div>

                    {nk.languages ? (
                      <p className="mt-1.5 hidden text-xs text-brand-ink-muted sm:block">
                        {nk.languages}
                      </p>
                    ) : null}

                    {matchedService?.startingFee ? (
                      <p className="mt-2 text-[11px] font-semibold tabular-nums text-brand-accent-ink sm:text-xs">
                        Starting PKR{" "}
                        {matchedService.startingFee.toLocaleString()}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-3 border-t border-brand-border pt-3 sm:mt-5 sm:pt-4">
                    <TrackedContactButtons
                      nikahKhwanId={nk.id}
                      serviceType={serviceType}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
