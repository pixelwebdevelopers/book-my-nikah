"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Loader2, MessageCircle, X } from "lucide-react";
import type { PublicNikahKhwan } from "@/lib/services-data";
import type { ServiceTypeKey } from "@/lib/nikah-khwan";

interface SingleProviderFloatingPillProps {
  provider: PublicNikahKhwan;
  serviceType: ServiceTypeKey;
  locationOverride?: string;
}

export function SingleProviderFloatingPill({
  provider,
  serviceType,
  locationOverride,
}: SingleProviderFloatingPillProps) {
  const [dismissed, setDismissed] = useState(false);
  const [loadingChannel, setLoadingChannel] = useState<
    "CALL" | "WHATSAPP" | null
  >(null);

  if (dismissed) return null;

  async function handleContact(channel: "CALL" | "WHATSAPP") {
    setLoadingChannel(channel);
    try {
      const res = await fetch("/api/track/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nikahKhwanId: provider.id,
          channel,
          serviceType,
        }),
      });
      const data = await res.json();
      if (res.ok && data.redirectUrl) {
        if (channel === "WHATSAPP") {
          window.open(data.redirectUrl, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = data.redirectUrl;
        }
      }
    } finally {
      setLoadingChannel(null);
    }
  }

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-max max-w-[calc(100vw-1rem)] -translate-x-1/2 sm:bottom-5">
      <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/95 py-1.5 pl-1.5 pr-2 shadow-xl backdrop-blur-sm sm:gap-2.5 sm:pr-2.5">
        {/* Circular Scholar Avatar */}
        <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-brand-accent/60 bg-brand-surface-warm">
          {provider.avatarUrl ? (
            <Image
              src={provider.avatarUrl}
              alt={provider.name}
              fill
              unoptimized
              sizes="36px"
              className="object-cover object-top"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-xs font-bold text-brand-primary">
              {provider.name.slice(0, 2).toUpperCase()}
            </span>
          )}
        </span>

        {/* Name & City */}
        <div className="min-w-0 max-w-[115px] pr-0.5 sm:max-w-[175px]">
          <p className="truncate text-xs font-semibold text-brand-ink sm:text-sm">
            {provider.name}
          </p>
          <p className="truncate text-[10px] text-brand-ink-muted">
            {locationOverride || provider.city}
          </p>
        </div>

        {/* Tracked WhatsApp Pill Button */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            disabled={loadingChannel !== null}
            onClick={() => handleContact("WHATSAPP")}
            aria-label={`WhatsApp ${provider.name}`}
            className="inline-flex items-center gap-1 rounded-full bg-brand-primary px-3.5 py-1.5 text-[11px] font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-primary-hover disabled:opacity-60 sm:px-4 sm:text-xs"
          >
            {loadingChannel === "WHATSAPP" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <MessageCircle className="h-3.5 w-3.5" />
            )}
            <span>WhatsApp</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss contact bar"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-brand-ink-muted transition-colors hover:bg-brand-surface-warm hover:text-brand-ink"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

interface RandomProviderFloatingPillProps {
  providers: PublicNikahKhwan[];
  serviceType?: ServiceTypeKey;
  locationOverride?: string;
}

export function RandomProviderFloatingPill({
  providers,
  serviceType,
  locationOverride,
}: RandomProviderFloatingPillProps) {
  const [randomIndex, setRandomIndex] = useState<number | null>(null);

  useEffect(() => {
    if (providers.length >= 2 && providers.length <= 3) {
      setRandomIndex(Math.floor(Math.random() * providers.length));
    } else {
      setRandomIndex(null);
    }
  }, [providers.length]);

  if (providers.length === 0 || providers.length > 3) {
    return null;
  }

  const selectedProvider =
    providers.length === 1
      ? providers[0]
      : randomIndex !== null
        ? (providers[randomIndex] ?? providers[0])
        : null;

  if (!selectedProvider) {
    return null;
  }

  const resolvedServiceType =
    serviceType ||
    (selectedProvider.services[0]?.serviceType as ServiceTypeKey | undefined) ||
    "TRADITIONAL_NIKAH";

  return (
    <SingleProviderFloatingPill
      provider={selectedProvider}
      serviceType={resolvedServiceType}
      locationOverride={locationOverride}
    />
  );
}
