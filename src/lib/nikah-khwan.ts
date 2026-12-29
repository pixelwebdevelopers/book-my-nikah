export const SERVICE_TYPE_META = {
  TRADITIONAL_NIKAH: {
    label: "Traditional Nikah",
    shortLabel: "Traditional",
    description: "In-person Nikah ceremony at home, masjid, or wedding venue.",
  },
  ONLINE_NIKAH: {
    label: "Online Nikah",
    shortLabel: "Online",
    description: "Shariah-compliant video Nikah ceremony with witnesses.",
  },
  COURT_MARRIAGE: {
    label: "Court Marriage",
    shortLabel: "Court",
    description: "Legal court marriage documentation & Nikah registration.",
  },
} as const;

export type ServiceTypeKey = keyof typeof SERVICE_TYPE_META;

export const DOCUMENT_TYPE_META = {
  CNIC: { label: "CNIC / National ID" },
  LICENSE: { label: "Nikah Registrar License" },
  CERTIFICATE: { label: "Qualification Certificate" },
  OTHER: { label: "Other Supporting Document" },
} as const;

export type DocumentTypeKey = keyof typeof DOCUMENT_TYPE_META;

export function slugifyName(name: string, city?: string): string {
  const base = city ? `${name} ${city}` : name;
  return base
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function normalizePhoneForWhatsApp(phone: string): string {
  return phone.replace(/[^\d]/g, "");
}

const KNOWN_CITY_SLUGS: Record<string, string> = {
  lahore: "Lahore",
  karachi: "Karachi",
  islamabad: "Islamabad",
  rawalpindi: "Rawalpindi",
  faisalabad: "Faisalabad",
  multan: "Multan",
};

const ONLINE_COUNTRY_SLUGS: Record<string, string> = {
  uk: "the UK",
  uae: "the UAE",
  "saudi-arabia": "Saudi Arabia",
  usa: "the USA",
  canada: "Canada",
};

const VENUE_MESSAGE_PHRASES: Record<string, string> = {
  mosque: "Nikah in a Mosque",
  "shadi-hall": "Nikah Khawan services for a Shadi Hall / Marquee",
  home: "Home Nikah services",
  "registrar-office": "Nikah at a Nikah Registrar Office",
};

export interface WhatsAppMessageContext {
  serviceType?: string | null;
  city?: string | null;
  refererUrl?: string | null;
}

function buildWhatsAppInquiryText(
  nikahKhwanName: string,
  context?: WhatsAppMessageContext
): string {
  const prefix = `Assalamu Alaikum ${nikahKhwanName}, I found your profile on BookMyNikah and would like to inquire about`;

  let pathname = "";
  if (context?.refererUrl) {
    try {
      pathname = new URL(context.refererUrl).pathname.toLowerCase();
    } catch {
      pathname = context.refererUrl.toLowerCase();
    }
  }
  const segments = pathname.split("/").filter(Boolean);
  const serviceType = context?.serviceType || null;

  // 1. Traditional Nikah venue pages: /traditional-nikah/<city>/<venue>
  if (segments[0] === "traditional-nikah" && segments[1] && segments[2]) {
    const cityLabel = KNOWN_CITY_SLUGS[segments[1]];
    const venuePhrase = VENUE_MESSAGE_PHRASES[segments[2]];
    if (cityLabel && venuePhrase) {
      return `${prefix} ${venuePhrase} in ${cityLabel}.`;
    }
  }

  // 2. Online Nikah country pages: /online-nikah/<country>
  if (segments[0] === "online-nikah" && segments[1]) {
    const countryLabel = ONLINE_COUNTRY_SLUGS[segments[1]];
    if (countryLabel) {
      return `${prefix} Online Nikah services from ${countryLabel}.`;
    }
  }

  // Determine city from URL path if present, else explicit context.city
  const cityFromPath =
    segments
      .map((seg) => KNOWN_CITY_SLUGS[seg])
      .find((label): label is string => Boolean(label)) || null;
  const cityLabel =
    cityFromPath ||
    (context?.city ? KNOWN_CITY_SLUGS[context.city.toLowerCase()] || context.city : null);

  // 3. Explicit service section or service route
  if (serviceType === "ONLINE_NIKAH" || segments[0] === "online-nikah") {
    return `${prefix} Online Nikah services.`;
  }

  if (serviceType === "COURT_MARRIAGE" || segments[0] === "court-marriage") {
    return cityLabel
      ? `${prefix} Court Marriage services in ${cityLabel}.`
      : `${prefix} Court Marriage services.`;
  }

  if (serviceType === "TRADITIONAL_NIKAH" || segments[0] === "traditional-nikah") {
    return cityLabel
      ? `${prefix} Traditional Nikah & Nikah Nama registration services in ${cityLabel}.`
      : `${prefix} Traditional Nikah services.`;
  }

  // 4. City hub page: /lahore, /karachi, etc.
  if (segments.length === 1 && cityFromPath) {
    return `${prefix} Nikah services in ${cityFromPath}.`;
  }

  // 5. Homepage, general directory, or profile page
  return `${prefix} Nikah services.`;
}

export function buildWhatsAppUrl(
  phone: string,
  nikahKhwanName: string,
  context?: WhatsAppMessageContext
): string {
  const digits = normalizePhoneForWhatsApp(phone);
  const message = encodeURIComponent(
    buildWhatsAppInquiryText(nikahKhwanName, context)
  );
  return `https://wa.me/${digits}?text=${message}`;
}

export function buildTelUrl(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function parseSecondaryCities(
  raw?: string | string[] | null,
  primaryCity?: string
): string[] {
  const items = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(",")
      : [];
  const primaryLower = primaryCity?.trim().toLowerCase() || "";
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of items) {
    const trimmed = item.trim();
    if (!trimmed) continue;
    const lower = trimmed.toLowerCase();
    if (lower === primaryLower || seen.has(lower)) continue;
    seen.add(lower);
    result.push(trimmed);
  }
  return result;
}

export function serializeSecondaryCities(
  raw?: string | string[] | null,
  primaryCity?: string
): string | null {
  const list = parseSecondaryCities(raw, primaryCity);
  return list.length > 0 ? list.join(", ") : null;
}

export function matchesSecondaryCity(
  rawSecondaryCities: string | null | undefined,
  targetCity: string
): boolean {
  const target = targetCity.trim().toLowerCase();
  if (!target || !rawSecondaryCities) return false;
  return parseSecondaryCities(rawSecondaryCities).some(
    (c) => c.toLowerCase() === target
  );
}
