"use client";

import { useState } from "react";
import { Loader2, MessageCircle, PhoneCall } from "lucide-react";
import type { ServiceTypeKey } from "@/lib/nikah-khwan";

interface TrackedContactButtonsProps {
  nikahKhwanId: number;
  serviceType?: ServiceTypeKey;
}

export function TrackedContactButtons({
  nikahKhwanId,
  serviceType,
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
        body: JSON.stringify({ nikahKhwanId, channel, serviceType }),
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
    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        disabled={loadingChannel !== null}
        onClick={() => handleContact("CALL")}
        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-primary bg-brand-surface px-3 py-2 text-xs font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-brand-ink-on-dark disabled:opacity-60"
      >
        {loadingChannel === "CALL" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <PhoneCall className="h-3.5 w-3.5" />
        )}
        <span>Call</span>
      </button>

      <button
        type="button"
        disabled={loadingChannel !== null}
        onClick={() => handleContact("WHATSAPP")}
        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-whatsapp px-3 py-2 text-xs font-semibold text-brand-ink-on-dark transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {loadingChannel === "WHATSAPP" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <MessageCircle className="h-3.5 w-3.5" />
        )}
        <span>WhatsApp</span>
      </button>
    </div>
  );
}
