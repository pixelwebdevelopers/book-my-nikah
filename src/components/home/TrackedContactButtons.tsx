"use client";

import { useState } from "react";
import { Loader2, MessageCircle } from "lucide-react";
import type { ServiceTypeKey } from "@/lib/nikah-khwan";

interface TrackedContactButtonsProps {
  nikahKhwanId: number;
  serviceType?: ServiceTypeKey;
  city?: string;
}

export function TrackedContactButtons({
  nikahKhwanId,
  serviceType,
  city,
}: TrackedContactButtonsProps) {
  const [loadingChannel, setLoadingChannel] = useState<
    "CALL" | "WHATSAPP" | null
  >(null);

  async function handleContact(channel: "CALL" | "WHATSAPP") {
    setLoadingChannel(channel);
    try {
      const res = await fetch("/api/track/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nikahKhwanId, channel, serviceType, city }),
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
    <button
      type="button"
      disabled={loadingChannel !== null}
      onClick={() => handleContact("WHATSAPP")}
      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-primary px-3 py-2 text-xs font-semibold text-brand-ink-on-dark transition-colors hover:bg-brand-primary-hover disabled:opacity-60"
    >
      {loadingChannel === "WHATSAPP" ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <MessageCircle className="h-3.5 w-3.5" />
      )}
      <span>WhatsApp</span>
    </button>
  );
}
