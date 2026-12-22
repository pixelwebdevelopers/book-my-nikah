"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    let sessionId = "";
    try {
      sessionId = sessionStorage.getItem("bmn_sid") || "";
      if (!sessionId) {
        sessionId = Math.random().toString(36).slice(2, 14);
        sessionStorage.setItem("bmn_sid", sessionId);
      }
    } catch {
      // Ignore storage restrictions
    }

    fetch("/api/track/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, sessionId }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
