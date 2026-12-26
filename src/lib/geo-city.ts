export const TARGET_CITY_SLUGS = [
  "lahore",
  "karachi",
  "islamabad",
  "rawalpindi",
  "faisalabad",
  "multan",
] as const;

export const CITY_IMAGE_MAP: Record<string, string> = {
  Lahore: "/images/city-lahore.webp",
  Karachi: "/images/city-karachi.webp",
  Islamabad: "/images/city-islamabad.webp",
  Rawalpindi: "/images/city-rawalpindi.webp",
  Faisalabad: "/images/city-faisalabad.webp",
  Multan: "/images/city-multan.webp",
};

export function matchTargetCity(rawCity?: string | null): string | null {
  if (!rawCity) return null;
  const normalized = decodeURIComponent(rawCity).trim().toLowerCase();
  const matched = TARGET_CITY_SLUGS.find((c) => c === normalized);
  if (!matched) return null;
  return matched.charAt(0).toUpperCase() + matched.slice(1);
}

let cachedGeoPromise: Promise<string | null> | null = null;

export function fetchDetectedCity(): Promise<string | null> {
  if (!cachedGeoPromise) {
    cachedGeoPromise = fetch("/api/geo")
      .then((res) => (res.ok ? res.json() : { city: null }))
      .then((data: { city?: string | null }) => matchTargetCity(data.city))
      .catch(() => null);
  }
  return cachedGeoPromise;
}
