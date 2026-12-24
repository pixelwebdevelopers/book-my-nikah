export const siteConfig = {
  name: "BookMyNikah",
  title: "BookMyNikah — Seamless Nikah Booking & Islamic Marriage Services",
  description:
    "Plan and book your Nikah ceremony with trusted officiants, venues, and Islamic marriage services on BookMyNikah.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bookmynikah.com",
  locale: "en_US",
  language: "en",
  twitterHandle: "@bookmynikah",
  contactEmail: "support@bookmynikah.com",
  supportWhatsapp: "+92 300 0000000",
  supportWhatsappDigits: "923000000000",
  keywords: [
    "BookMyNikah",
    "Nikah booking",
    "Islamic marriage",
    "Nikah officiant",
    "Nikah ceremony",
    "Muslim wedding services",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
