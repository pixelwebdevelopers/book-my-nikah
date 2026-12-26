import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { matchTargetCity } from "@/lib/geo-city";

function isLocalOrPrivateIp(ip: string): boolean {
  if (!ip) return true;
  const clean = ip.replace(/^::ffff:/, "").trim();
  return (
    clean === "127.0.0.1" ||
    clean === "::1" ||
    clean === "localhost" ||
    clean.startsWith("10.") ||
    clean.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(clean)
  );
}

export async function GET() {
  const hdrs = await headers();

  // 1. Check CDN geolocation headers (Cloudflare / Vercel)
  const cdnCity =
    hdrs.get("cf-ipcity") || hdrs.get("x-vercel-ip-city") || null;
  const matchedCdn = matchTargetCity(cdnCity);
  if (matchedCdn) {
    return NextResponse.json({ city: matchedCdn, source: "cdn" });
  }

  // 2. Extract client IP
  const forwardedFor = hdrs.get("x-forwarded-for");
  const rawIp =
    (forwardedFor ? forwardedFor.split(",")[0]?.trim() : "") ||
    hdrs.get("x-real-ip") ||
    "";

  const host = hdrs.get("host") || "";
  if (
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    isLocalOrPrivateIp(rawIp)
  ) {
    // Default to Lahore on localhost for testing purposes
    return NextResponse.json({ city: "Lahore", source: "localhost-default" });
  }

  // 3. Lightweight server-side IP lookup fallback for public VPS IPs
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(
      `http://ip-api.com/json/${encodeURIComponent(rawIp)}?fields=status,city`,
      { signal: controller.signal, cache: "no-store" }
    );
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as { status?: string; city?: string };
      const matched = data.status === "success" ? matchTargetCity(data.city) : null;
      return NextResponse.json({ city: matched, source: "ip-api" });
    }
  } catch {
    // Fail silently if lookup times out
  }

  return NextResponse.json({ city: null, source: "none" });
}
