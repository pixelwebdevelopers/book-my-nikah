"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { TrackedContactButtons } from "@/components/home/TrackedContactButtons";
import type { PublicNikahKhwan } from "@/lib/services-data";
import {
  SERVICE_TYPE_META,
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

const SERVICE_FILTERS: Array<{ key: "ALL" | ServiceTypeKey; label: string }> = [
  { key: "ALL", label: "All Services" },
  { key: "TRADITIONAL_NIKAH", label: "Traditional Nikah" },
  { key: "ONLINE_NIKAH", label: "Online Nikah" },
  { key: "COURT_MARRIAGE", label: "Court Marriage" },
];

interface NikahKhwansDirectoryProps {
  providers: PublicNikahKhwan[];
  initialCity?: string;
  initialService?: string;
}

function normalizeCity(raw?: string): string {
  if (!raw) return "ALL";
  const found = TARGET_CITIES.find(
    (c) => c.toLowerCase() === raw.trim().toLowerCase()
  );
  return found ?? "ALL";
}

function normalizeService(raw?: string): "ALL" | ServiceTypeKey {
  if (!raw) return "ALL";
  const upper = raw.trim().toUpperCase();
  if (
    upper === "TRADITIONAL_NIKAH" ||
    upper === "ONLINE_NIKAH" ||
    upper === "COURT_MARRIAGE"
  ) {
    return upper;
  }
  return "ALL";
}

export function NikahKhwansDirectory({
  providers,
  initialCity,
  initialService,
}: NikahKhwansDirectoryProps) {
  const [selectedCity, setSelectedCity] = useState<string>(() =>
    normalizeCity(initialCity)
  );
  const [selectedService, setSelectedService] = useState<
    "ALL" | ServiceTypeKey
  >(() => normalizeService(initialService));

  const serviceFiltered = providers.filter(
    (p) =>
      selectedService === "ALL" ||
      p.services.some((s) => s.serviceType === selectedService)
  );

  const filtered =
    selectedCity === "ALL"
      ? serviceFiltered
      : (() => {
          const primary = serviceFiltered.filter(
            (p) => p.city.toLowerCase() === selectedCity.toLowerCase()
          );
          if (primary.length > 0) return primary;
          return serviceFiltered
            .filter((p) =>
              matchesSecondaryCity(p.secondaryCities, selectedCity)
            )
            .map((p) => ({
              ...p,
              city: selectedCity,
              area: "",
            }));
        })();

  const citySlug = selectedCity !== "ALL" ? selectedCity.toLowerCase() : null;

  return (
    <div>
      {/* Filter Controls */}
      <div className="space-y-4 rounded-2xl border border-brand-border bg-brand-surface p-4 shadow-xs sm:p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
            Filter by Service
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SERVICE_FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setSelectedService(item.key)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedService === item.key
                    ? "bg-brand-primary text-brand-ink-on-dark"
                    : "border border-brand-border bg-brand-bg text-brand-ink-secondary hover:border-brand-accent hover:text-brand-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-brand-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-ink">
            Filter by City
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCity("ALL")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                selectedCity === "ALL"
                  ? "bg-brand-primary text-brand-ink-on-dark"
                  : "border border-brand-border bg-brand-bg text-brand-ink-secondary hover:border-brand-accent hover:text-brand-ink"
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
                      : "border border-brand-border bg-brand-bg text-brand-ink-secondary hover:border-brand-accent hover:text-brand-ink"
                  }`}
                >
                  {city}
                  {count > 0 ? ` (${count})` : ""}
                </button>
              );
            })}
          </div>
        </div>

        {/* Contextual Link to Dedicated City or Online Nikah Page */}
        {selectedService === "ONLINE_NIKAH" ? (
          <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-brand-border bg-brand-surface-warm px-4 py-3 sm:flex-row sm:items-center">
            <p className="text-xs text-brand-ink-secondary sm:text-sm">
              Online Nikah is available across all cities &amp; overseas via one
              unified process.
            </p>
            <Link
              href="/online-nikah"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-accent-ink sm:text-sm"
            >
              <span>View Online Nikah Guide</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : citySlug ? (
          <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-brand-border bg-brand-surface-warm px-4 py-3 sm:flex-row sm:items-center">
            <p className="text-xs text-brand-ink-secondary sm:text-sm">
              Looking for local Union Council rules &amp; venue coverage in{" "}
              <strong className="text-brand-ink">{selectedCity}</strong>?
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-semibold sm:text-sm">
              <Link
                href={`/traditional-nikah/${citySlug}`}
                className="inline-flex items-center gap-1 text-brand-primary hover:text-brand-accent-ink"
              >
                <span>Nikah Khawan in {selectedCity}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/court-marriage/${citySlug}`}
                className="inline-flex items-center gap-1 text-brand-primary hover:text-brand-accent-ink"
              >
                <span>Court Marriage in {selectedCity}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-brand-ink-muted sm:text-sm">
        <span>
          Showing <strong className="text-brand-ink">{filtered.length}</strong>{" "}
          verified{" "}
          {filtered.length === 1 ? "Nikah Khawan" : "Nikah Khawans"}
          {selectedCity !== "ALL" ? ` in ${selectedCity}` : " across Pakistan"}
        </span>
        {selectedCity !== "ALL" || selectedService !== "ALL" ? (
          <button
            type="button"
            onClick={() => {
              setSelectedCity("ALL");
              setSelectedService("ALL");
            }}
            className="font-semibold text-brand-primary hover:text-brand-accent-ink"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {/* Providers Grid */}
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-brand-border bg-brand-surface p-8 text-center text-sm text-brand-ink-secondary">
          No verified Nikah Khawans match the selected filter right now. Try
          resetting your filters above.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {filtered.map((nk) => {
            const activeServiceKey: ServiceTypeKey =
              selectedService !== "ALL"
                ? selectedService
                : nk.services[0]?.serviceType ?? "TRADITIONAL_NIKAH";
            const matchedService = nk.services.find(
              (s) => s.serviceType === activeServiceKey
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
                      alt={`${nk.name} — Nikah Khawan in ${nk.city}`}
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

                    <div className="mt-2 flex flex-wrap gap-1">
                      {nk.services.map((svc) => (
                        <span
                          key={svc.serviceType}
                          className="rounded-md bg-brand-surface-warm px-2 py-0.5 text-[10px] font-medium text-brand-ink-secondary"
                        >
                          {SERVICE_TYPE_META[svc.serviceType].label}
                        </span>
                      ))}
                    </div>

                    {nk.languages ? (
                      <p className="mt-2 hidden text-xs text-brand-ink-muted sm:block">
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
                      serviceType={activeServiceKey}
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
