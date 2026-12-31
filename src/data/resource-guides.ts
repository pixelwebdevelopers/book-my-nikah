export interface ResourceGuideItem {
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
  publishedAt: string;
  readTimeMinutes: number;
}

/**
 * Ordered newest-first so newly added guides appear at the top of `/resources`
 * and on the homepage Latest Articles section.
 */
export const PILLAR_GUIDES: ResourceGuideItem[] = [
  {
    slug: "/resources/documents-required-for-nikah-in-karachi",
    category: "Karachi Checklist",
    title: "Documents Required for Nikah in Karachi (2027 Checklist)",
    description:
      "Sindh 18+ age verification, CNICs, witnesses, Talaq Nama, Haq Mehr entries, and TMC/CBC filing requirements.",
    image: "/images/resources/karachi-nikah-documents.jpg",
    publishedAt: "2027-01-01T00:50:00.000Z",
    readTimeMinutes: 7,
  },
  {
    slug: "/resources/is-online-nikah-valid-in-islam",
    category: "Online Nikah",
    title: "Is Online Nikah Valid in Islam? Shariah & Legal Rulings",
    description:
      "Majlis-e-Aqd, Wakeel proxy representation, witnesses, and MFLO 1961 legal registration explained.",
    image: "/images/resources/online-nikah-shariah-validity.jpg",
    publishedAt: "2027-01-01T00:48:00.000Z",
    readTimeMinutes: 7,
  },
  {
    slug: "/resources/how-online-nikah-works-step-by-step",
    category: "Online Nikah",
    title: "How Online Nikah Works Step-by-Step in Pakistan",
    description:
      "6-step remote video Nikah workflow from document checks and Wakeel setup to NADRA MRC and MoFA delivery.",
    image: "/images/resources/online-nikah-step-by-step.jpg",
    publishedAt: "2027-01-01T00:46:00.000Z",
    readTimeMinutes: 6,
  },
  {
    slug: "/resources/best-mosques-for-nikah-in-karachi",
    category: "Karachi Venues",
    title: "Best Mosques for Nikah in Karachi: Permissions & Timings",
    description:
      "DHA, Clifton, PECHS, Gulshan, and North Nazimabad Masjid permissions, prayer windows, and registrar rules.",
    image: "/images/resources/karachi-best-mosques-nikah.jpg",
    publishedAt: "2027-01-01T00:44:00.000Z",
    readTimeMinutes: 6,
  },
  {
    slug: "/resources/urgent-same-day-nikah-karachi",
    category: "Same-Day Karachi",
    title: "Urgent Same-Day Nikah Khawan in Karachi: Booking Guide",
    description:
      "Rapid doorstep dispatch, WhatsApp Form II pre-drafting, 18+ CNIC checks, and avoiding unregistered agents.",
    image: "/images/resources/urgent-same-day-nikah-karachi.jpg",
    publishedAt: "2027-01-01T00:42:00.000Z",
    readTimeMinutes: 6,
  },
  {
    slug: "/resources/sunnah-of-masjid-nikah-etiquette",
    category: "Islamic Etiquette",
    title: "Sunnah of Masjid Nikah: Blessings, Hadith & Etiquette",
    description:
      "Prophetic traditions on simple Masjid Nikah, Khutbah-tul-Haajah, practical etiquette, and legal filing.",
    image: "/images/resources/sunnah-masjid-nikah.jpg",
    publishedAt: "2027-01-01T00:40:00.000Z",
    readTimeMinutes: 5,
  },
  {
    slug: "/resources/nikah-nama-columns-13-to-19-guide",
    category: "Legal Contract",
    title: "Nikah Nama Columns 13 to 19 Explained (25-Column Guide)",
    description:
      "Detailed breakdown of Haq Mehr, special conditions, delegated divorce rights (Col 18), and 4-copy distribution under MFLO 1961.",
    image: "/images/resources/nikah-nama-guide.webp",
    publishedAt: "2026-12-26T12:00:00.000Z",
    readTimeMinutes: 8,
  },
  {
    slug: "/resources/nadra-mrc-registration-process",
    category: "NADRA & Union Council",
    title: "NADRA Marriage Registration Certificate (MRC) Guide",
    description:
      "Step-by-step Union Council & Cantonment Board filing, documents checklist, timelines, and MRC spelling corrections.",
    image: "/images/resources/nadra-mrc-guide.webp",
    publishedAt: "2026-12-26T11:00:00.000Z",
    readTimeMinutes: 7,
  },
  {
    slug: "/resources/mofa-attestation-nikah-nama-nadra-mrc",
    category: "Spouse Visas",
    title: "MoFA & Embassy Attestation for Nikah Nama & NADRA MRC",
    description:
      "Prepare your marriage documents for UK, UAE, Saudi, US, Canadian, and Schengen spouse visas with MoFA & embassy stamps.",
    image: "/images/resources/mofa-attestation-guide.webp",
    publishedAt: "2026-12-26T10:00:00.000Z",
    readTimeMinutes: 7,
  },
  {
    slug: "/resources/haq-mehr-types-and-legal-rights-pakistan",
    category: "Islamic & Legal Rights",
    title: "Haq Mehr in Islam & Pakistani Law (Prompt vs. Deferred)",
    description:
      "Compare Mu'ajjal vs. Ghair-Mu'ajjal Haq Mehr, gold/property entries in Columns 13–16, and legal enforceability.",
    image: "/images/resources/haq-mehr-guide.webp",
    publishedAt: "2026-12-26T09:00:00.000Z",
    readTimeMinutes: 6,
  },
  {
    slug: "/resources/court-marriage-fees-and-affidavit-pakistan",
    category: "Court Marriage",
    title: "Court Marriage Costs, Timeline & Free-Will Affidavit",
    description:
      "Transparent breakdown of same-day chamber execution, stamp-paper Affidavit of Free Will, and registration costs.",
    image: "/images/resources/court-fees-guide.webp",
    publishedAt: "2026-12-26T08:00:00.000Z",
    readTimeMinutes: 6,
  },
  {
    slug: "/resources/wakalat-nama-online-nikah-pakistan",
    category: "Online Nikah",
    title: "Wakalat Nama (Special Power of Attorney) for Online Nikah",
    description:
      "How overseas brides and grooms appoint a Wakeel in Pakistan and attest their Wakalat Nama at Embassies abroad.",
    image: "/images/resources/wakalat-nama-guide.webp",
    publishedAt: "2026-12-26T07:00:00.000Z",
    readTimeMinutes: 6,
  },
  {
    slug: "/resources/traditional-nikah-vs-court-marriage-vs-online-nikah",
    category: "Comparison Guide",
    title: "Traditional Nikah vs. Court Marriage vs. Online Nikah",
    description:
      "Side-by-side comparison of venue, witnesses, timing, privacy, and NADRA MRC eligibility under MFLO 1961.",
    image: "/images/service-traditional.webp",
    publishedAt: "2026-12-26T06:00:00.000Z",
    readTimeMinutes: 6,
  },
  {
    slug: "/resources/foreign-national-marrying-in-pakistan-guide",
    category: "International",
    title: "Foreign National Marrying in Pakistan: Complete Checklist",
    description:
      "Passport, visa, Single Status / Embassy NOC, Nikah Nama, NADRA MRC, and MoFA attestation steps for international couples.",
    image: "/images/resources/mofa-attestation-guide.webp",
    publishedAt: "2026-12-26T05:00:00.000Z",
    readTimeMinutes: 7,
  },
  {
    slug: "/resources/second-marriage-permission-pakistan-mflo",
    category: "MFLO Section 6",
    title: "Second Marriage Permission Under Section 6 of MFLO 1961",
    description:
      "Arbitration Council written permission, Nikah Nama Column 21, and statutory penalties explained.",
    image: "/images/service-court.webp",
    publishedAt: "2026-12-26T04:00:00.000Z",
    readTimeMinutes: 6,
  },
  {
    slug: "/resources/verify-nikah-khwan-union-council-license",
    category: "Verification",
    title: "How to Verify a Nikah Khawan's Union Council License",
    description:
      "4-point verification checklist and red flags to protect your marriage registration before signing.",
    image: "/images/nikah-khwans-hero.webp",
    publishedAt: "2026-12-26T03:00:00.000Z",
    readTimeMinutes: 5,
  },
];
