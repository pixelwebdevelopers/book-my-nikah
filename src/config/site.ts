export const siteConfig = {
  name: "BookMyNikah",
  title: "BookMyNikah — Seamless Nikah Booking & Islamic Marriage Services",
  description:
    "Plan and book your Nikah ceremony with trusted officiants, venues, and Islamic marriage services on BookMyNikah.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bookmynikah.com",
  locale: "en_US",
  language: "en",
  twitterHandle: "@bookmynikah",
  contactEmail: "info@bookmynikkah.com",
  supportWhatsapp: "+92 327 4428151",
  supportWhatsappDigits: "923274428151",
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
