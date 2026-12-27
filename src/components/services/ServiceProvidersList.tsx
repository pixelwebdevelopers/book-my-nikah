"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, MapPin } from "lucide-react";
import { TrackedContactButtons } from "@/components/home/TrackedContactButtons";
import { SingleProviderFloatingPill } from "@/components/services/SingleProviderFloatingPill";
import type { PublicNikahKhwan } from "@/lib/services-data";
import {
  matchesSecondaryCity,
  type ServiceTypeKey,
} from "@/lib/nikah-khwan";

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
  enableFloatingPill?: boolean;
  locationOverride?: string;
}

export function ServiceProvidersList({
  providers,
  serviceType,
  initialCity = "ALL",
  hideCityFilter = false,
  enableFloatingPill = true,
  locationOverride,
}: ServiceProvidersListProps) {
  const [selectedCity, setSelectedCity] = useState(initialCity);

  const filtered =
    selectedCity === "ALL"
      ? providers
      : (() => {
          const primary = providers.filter(
            (p) => p.city.toLowerCase() === selectedCity.toLowerCase()
          );
          if (primary.length > 0) return primary;
          return providers
            .filter((p) =>
              matchesSecondaryCity(p.secondaryCities, selectedCity)
            )
            .map((p) => ({
              ...p,
              city: selectedCity,
              area: "",
            }));
        })();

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

      {/* Providers Grid (Responsive to count: 1 = Spotlight, 2 = 2-col, 3 = 3-col, 4+ = 4-col) */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface p-8 text-center text-sm text-brand-ink-secondary">
          {hideCityFilter
            ? `No registered Nikah Khwans are currently available for ${selectedCity} under this service.`
            : `No registered Nikah Khwans available for ${selectedCity} under this service yet. Try selecting "All Cities" above.`}
        </div>
      ) : filtered.length === 1 ? (
        (() => {
          const nk = filtered[0];
          const matchedService = nk.services.find(
            (s) => s.serviceType === serviceType
          );
          return (
            <article className="group mt-8 flex flex-row overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:border-brand-accent/70 hover:shadow-lg">
              <div className="relative w-32 shrink-0 overflow-hidden bg-brand-surface-warm sm:w-48 md:aspect-square md:w-72">
                {nk.avatarUrl ? (
                  <Image
                    src={nk.avatarUrl}
                    alt={`${nk.name} — Nikah Khwan in ${nk.city}`}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 128px, (max-width: 768px) 192px, 288px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-brand-primary md:text-3xl">
                    {nk.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-brand-surface/95 px-2 py-0.5 text-[10px] font-semibold text-brand-primary shadow-xs sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
                  <MapPin size={12} className="h-3 w-3 text-brand-accent sm:h-3.5 sm:w-3.5" />
                  <span>{locationOverride || nk.city}</span>
                </span>
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between p-3.5 sm:p-5 md:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                    <h3 className="font-serif text-base font-bold leading-snug text-brand-ink sm:text-xl md:text-2xl">
                      {nk.name}
                    </h3>
                    {nk.isVerified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-surface-warm px-2 py-0.5 text-[10px] font-semibold text-brand-primary sm:px-3 sm:py-1 sm:text-xs">
                        <CheckCircle2
                          size={12}
                          className="h-3 w-3 text-brand-whatsapp sm:h-3.5 sm:w-3.5"
                        />
                        <span className="hidden sm:inline">Registered Registrar</span>
                        <span className="sm:hidden">Registered</span>
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-brand-ink-secondary sm:mt-3 sm:gap-x-6 sm:text-sm">
                    <span className="font-medium tabular-nums">
                      {nk.experienceYears}+ yrs exp
                    </span>
                    {!locationOverride && nk.area ? (
                      <span className="hidden sm:inline">Area: {nk.area}</span>
                    ) : null}
                    {nk.languages ? (
                      <span className="truncate">{nk.languages}</span>
                    ) : null}
                  </div>

                  {nk.qualification ? (
                    <p className="mt-1.5 hidden text-xs text-brand-ink-muted sm:block sm:text-sm">
                      Qualification: {nk.qualification}
                    </p>
                  ) : null}

                  {matchedService?.startingFee ? (
                    <p className="mt-2 text-xs font-semibold tabular-nums text-brand-accent-ink sm:mt-3 sm:text-sm">
                      Starting PKR {matchedService.startingFee.toLocaleString()}
                    </p>
                  ) : null}
                </div>

                <div className="mt-3 border-t border-brand-border pt-3 sm:mt-5 sm:pt-4 md:max-w-sm">
                  <TrackedContactButtons
                    nikahKhwanId={nk.id}
                    serviceType={serviceType}
                  />
                </div>
              </div>
            </article>
          );
        })()
      ) : filtered.length === 2 ? (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-2">
          {filtered.map((nk) => {
            const matchedService = nk.services.find(
              (s) => s.serviceType === serviceType
            );
            return (
              <article
                key={nk.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-lg lg:flex-row"
              >
                <div className="relative h-36 w-full shrink-0 overflow-hidden bg-brand-surface-warm sm:h-48 lg:aspect-square lg:h-auto lg:w-56">
                  {nk.avatarUrl ? (
                    <Image
                      src={nk.avatarUrl}
                      alt={`${nk.name} — Nikah Khwan in ${nk.city}`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 224px"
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
                    <span>{locationOverride || nk.city}</span>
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
                          <span>Registered</span>
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="tabular-nums">
                        {nk.experienceYears}+ yrs exp
                      </span>
                    </div>

                    {!locationOverride && nk.area ? (
                      <p className="mt-1.5 hidden text-xs text-brand-ink-secondary lg:block">
                        Area: {nk.area}
                      </p>
                    ) : null}

                    {nk.languages ? (
                      <p className="mt-1 hidden text-xs text-brand-ink-muted sm:block">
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

                  <div className="mt-3 border-t border-brand-border pt-3 sm:mt-4 sm:pt-3.5">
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
      ) : (
        <div
          className={`mt-8 grid grid-cols-2 gap-3 sm:gap-5 ${
            filtered.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
        >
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
                    <span>{locationOverride || nk.city}</span>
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
                          <span>Registered</span>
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

      {enableFloatingPill && filtered.length === 1 ? (
        <SingleProviderFloatingPill
          provider={filtered[0]}
          serviceType={serviceType}
          locationOverride={locationOverride}
        />
      ) : null}
    </div>
  );
}
