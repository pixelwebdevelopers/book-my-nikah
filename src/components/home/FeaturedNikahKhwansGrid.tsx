"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { CheckCircle2, MapPin } from "lucide-react";
import {
  SERVICE_TYPE_META,
  matchesSecondaryCity,
  type ServiceTypeKey,
} from "@/lib/nikah-khwan";
import { fetchDetectedCity } from "@/lib/geo-city";
import { TrackedContactButtons } from "@/components/home/TrackedContactButtons";

export interface FeaturedKhwanItem {
  id: number;
  slug: string;
  name: string;
  avatarUrl: string | null;
  city: string;
  secondaryCities: string | null;
  area: string;
  experienceYears: number;
  languages: string | null;
  isVerified: boolean;
  services: Array<{ serviceType: string }>;
}

interface FeaturedNikahKhwansGridProps {
  providers: FeaturedKhwanItem[];
}

function hasService(
  nk: FeaturedKhwanItem,
  type: "TRADITIONAL_NIKAH" | "ONLINE_NIKAH" | "COURT_MARRIAGE"
): boolean {
  return nk.services.some((s) => s.serviceType === type);
}

export function FeaturedNikahKhwansGrid({
  providers,
}: FeaturedNikahKhwansGridProps) {
  const [detectedCity, setDetectedCity] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchDetectedCity().then((city) => {
      if (active && city) {
        setDetectedCity(city);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const displayed = useMemo(() => {
    if (!detectedCity) {
      return providers
        .slice(0, 4)
        .map((nk) => ({ nk, displayCity: nk.city }));
    }

    const targetLower = detectedCity.trim().toLowerCase();
    const isPrimary = (nk: FeaturedKhwanItem) =>
      nk.city.trim().toLowerCase() === targetLower;

    const primaryTraditional = providers.filter(
      (nk) => isPrimary(nk) && hasService(nk, "TRADITIONAL_NIKAH")
    );
    const secondaryTraditional =
      primaryTraditional.length === 0
        ? providers.filter(
            (nk) =>
              !isPrimary(nk) &&
              matchesSecondaryCity(nk.secondaryCities, detectedCity) &&
              hasService(nk, "TRADITIONAL_NIKAH")
          )
        : [];

    const primaryOnline = providers.filter(
      (nk) => isPrimary(nk) && hasService(nk, "ONLINE_NIKAH")
    );

    const primaryCourt = providers.filter(
      (nk) => isPrimary(nk) && hasService(nk, "COURT_MARRIAGE")
    );
    const secondaryCourt =
      primaryCourt.length === 0
        ? providers.filter(
            (nk) =>
              !isPrimary(nk) &&
              matchesSecondaryCity(nk.secondaryCities, detectedCity) &&
              hasService(nk, "COURT_MARRIAGE")
          )
        : [];

    const prioritized: Array<{ nk: FeaturedKhwanItem; displayCity: string }> =
      [];
    const seen = new Set<number>();

    const pushList = (list: FeaturedKhwanItem[], cityOverride?: string) => {
      for (const nk of list) {
        if (seen.has(nk.id)) continue;
        seen.add(nk.id);
        prioritized.push({
          nk,
          displayCity: cityOverride || nk.city,
        });
      }
    };

    // 1. Traditional Nikah in detected city (main city first, else secondary city)
    pushList(primaryTraditional);
    pushList(secondaryTraditional, detectedCity);
    // 2. Online Nikah in detected city
    pushList(primaryOnline);
    // 3. Court Marriage in detected city (main city first, else secondary city)
    pushList(primaryCourt);
    pushList(secondaryCourt, detectedCity);
    // 4. Fill remaining slots up to 4 with other active Nikah Khawans
    pushList(providers);

    return prioritized.slice(0, 4);
  }, [providers, detectedCity]);

  return (
    <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {displayed.map(({ nk, displayCity }) => (
        <article
          key={nk.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-lg"
        >
          {/* Prominent Portrait Header */}
          <div className="relative h-36 w-full overflow-hidden bg-brand-surface-warm sm:h-52">
            {nk.avatarUrl ? (
              <Image
                src={nk.avatarUrl}
                alt={`${nk.name} — Nikah Khawan in ${displayCity}`}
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
              <span>{displayCity}</span>
            </span>
          </div>

          {/* Card Body */}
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

              <div className="mt-2.5 flex flex-wrap gap-1 sm:mt-3.5 sm:gap-1.5">
                {nk.services.map((s) => (
                  <span
                    key={s.serviceType}
                    className="rounded-full border border-brand-border bg-brand-bg px-2 py-0.5 text-[10px] font-medium text-brand-primary sm:px-2.5 sm:text-[11px]"
                  >
                    {SERVICE_TYPE_META[s.serviceType as ServiceTypeKey]?.label ||
                      s.serviceType}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 border-t border-brand-border pt-3 sm:mt-5 sm:pt-4">
              <TrackedContactButtons nikahKhwanId={nk.id} city={displayCity} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
