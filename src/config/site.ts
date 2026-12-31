export const siteConfig = {
  name: "BookMyNikah",
  title: "BookMyNikah — Nikah Khawan, Online Nikah & Court Marriage Services in Pakistan",
  description:
    "Registered Nikah Khawan, Online Nikah, and Court Marriage services across Pakistan with official Union Council and NADRA registration.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bookmynikah.com",
  locale: "en_US",
  language: "en",
  twitterHandle: "@bookmynikah",
  contactEmail: "info@bookmynikkah.com",
  supportWhatsapp: "+92 327 4428151",
  supportWhatsappDigits: "923274428151",
  keywords: [
    "BookMyNikah",
    "Nikah Khawan",
    "Online Nikah",
    "Court Marriage",
    "Nikah Khawan in Lahore",
    "Nikah Khawan in Karachi",
    "Nikah Khawan in Islamabad",
    "Nikah Nama registration",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
