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

export function buildWhatsAppUrl(phone: string, nikahKhwanName: string): string {
  const digits = normalizePhoneForWhatsApp(phone);
  const message = encodeURIComponent(
    `Assalamu Alaikum ${nikahKhwanName}, I found your profile on BookMyNikah and would like to inquire about Nikah services.`
  );
  return `https://wa.me/${digits}?text=${message}`;
}

export function buildTelUrl(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}
