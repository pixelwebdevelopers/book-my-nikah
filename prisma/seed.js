/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

// Load environment variables using Next.js built-in env loader
try {
  const { loadEnvConfig } = require("@next/env");
  loadEnvConfig(process.cwd());
} catch {
  // Fallback to existing process.env
}

const prisma = new PrismaClient();

const SHARED_PHONE = "+923274428151";

const DUPLICATE_LEGACY_SLUGS = [
  "mufti-zubair-mahmood-lahore",
  "maulana-tariq-jamil-ansari-karachi",
  "allama-kamran-siddiqui-islamabad",
  "maulana-imran-ashraf-faisalabad",
  "qari-bilal-hassan-faisalabad",
];

const SAMPLE_NIKAH_KHWANS = [
  // --- 3 Unique Nikah Khwans (Traditional & Online Nikah, 1 unique image each) ---
  {
    slug: "maulana-ahmad-raza-lahore",
    name: "Maulana Ahmad Raza Qadri",
    avatarUrl: "/images/scholars/scholar-1.jpg",
    city: "Lahore",
    area: "DHA Phase 5 & Gulberg",
    experienceYears: 14,
    qualification: "Dars-e-Nizami & Registered Nikah Registrar",
    languages: "Urdu, English, Arabic, Punjabi",
    licenseNumber: "LHR-UC-142",
    feeRange: "PKR 10,000 - 20,000",
    bio: "Experienced licensed Nikah Khwan serving DHA, Gulberg, and Model Town in Lahore for traditional mosque, home, and marquee ceremonies as well as overseas online Nikah.",
    phoneNumber: SHARED_PHONE,
    whatsappNumber: SHARED_PHONE,
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 10000 },
      { serviceType: "ONLINE_NIKAH", startingFee: 12000 },
    ],
  },
  {
    slug: "qari-salman-farooq-karachi",
    name: "Qari Salman Farooq",
    avatarUrl: "/images/scholars/scholar-2.jpg",
    city: "Karachi",
    area: "Clifton & DHA Phase 6",
    experienceYears: 11,
    qualification: "Alimiyyah & Licensed Nikah Registrar",
    languages: "Urdu, English, Sindhi, Arabic",
    licenseNumber: "KHI-UC-089",
    feeRange: "PKR 10,000 - 18,000",
    bio: "Articulate bilingual Nikah Khwan conducting graceful English and Urdu Nikah khutbahs across Clifton, Defence, and PECHS in Karachi, plus international online Nikah.",
    phoneNumber: SHARED_PHONE,
    whatsappNumber: SHARED_PHONE,
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 10000 },
      { serviceType: "ONLINE_NIKAH", startingFee: 12000 },
    ],
  },
  {
    slug: "mufti-usman-ghani-islamabad",
    name: "Mufti Usman Ghani",
    avatarUrl: "/images/scholars/scholar-3.jpg",
    city: "Islamabad",
    area: "F-7, F-10 & E-11",
    experienceYears: 15,
    qualification: "MA Islamic Studies & Registered Nikah Khwan",
    languages: "Urdu, English, Arabic, Pashto",
    licenseNumber: "ISB-UC-051",
    feeRange: "PKR 12,000 - 25,000",
    bio: "Serving Islamabad and Rawalpindi for 15+ years with verified Traditional Nikah and Online Nikah ceremonies for local and overseas Pakistani families.",
    phoneNumber: SHARED_PHONE,
    whatsappNumber: SHARED_PHONE,
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 12000 },
      { serviceType: "ONLINE_NIKAH", startingFee: 15000 },
    ],
  },
  // --- Dedicated Family Law Advocates / Lawyers for Court Marriage ---
  {
    slug: "advocate-zubair-mahmood-lahore",
    name: "Advocate Zubair Mahmood",
    avatarUrl: null,
    city: "Lahore",
    area: "Aiwan-e-Adl & Gulberg",
    experienceYears: 16,
    qualification: "LL.B (Hons) & Family Law Advocate High Court",
    languages: "Urdu, English, Punjabi",
    licenseNumber: "LHR-BAR-410",
    feeRange: "PKR 15,000 - 25,000",
    bio: "Family law advocate in Lahore handling private same-day Court Marriage documentation, Affidavit of Free Will, and MCL / LCB Union Council registration.",
    phoneNumber: SHARED_PHONE,
    whatsappNumber: SHARED_PHONE,
    isVerified: true,
    isActive: true,
    services: [{ serviceType: "COURT_MARRIAGE", startingFee: 15000 }],
  },
  {
    slug: "advocate-tariq-ansari-karachi",
    name: "Advocate Tariq Ansari",
    avatarUrl: null,
    city: "Karachi",
    area: "Clifton & City Courts",
    experienceYears: 14,
    qualification: "LL.B & Family Law Counsel (Sindh Bar)",
    languages: "Urdu, English, Sindhi",
    licenseNumber: "KHI-BAR-314",
    feeRange: "PKR 15,000 - 25,000",
    bio: "Dedicated Court Marriage lawyer in Karachi ensuring 18+ Sindh Child Marriage Restraint Act compliance, Affidavit of Free Will, and TMC / CBC registration.",
    phoneNumber: SHARED_PHONE,
    whatsappNumber: SHARED_PHONE,
    isVerified: true,
    isActive: true,
    services: [{ serviceType: "COURT_MARRIAGE", startingFee: 15000 }],
  },
  {
    slug: "advocate-kamran-siddiqui-islamabad",
    name: "Advocate Kamran Siddiqui",
    avatarUrl: null,
    city: "Islamabad",
    area: "F-8 Markaz & Blue Area",
    experienceYears: 12,
    qualification: "LL.B (Shariah & Law) & Family Advocate",
    languages: "Urdu, English",
    licenseNumber: "ISB-BAR-119",
    feeRange: "PKR 18,000 - 28,000",
    bio: "Islamabad family law advocate specializing in discreet same-day Court Marriage chambers, ICT Union Council filing, and MoFA-ready documentation.",
    phoneNumber: SHARED_PHONE,
    whatsappNumber: SHARED_PHONE,
    isVerified: true,
    isActive: true,
    services: [{ serviceType: "COURT_MARRIAGE", startingFee: 18000 }],
  },
  {
    slug: "advocate-bilal-hassan-faisalabad",
    name: "Advocate Bilal Hassan",
    avatarUrl: null,
    city: "Faisalabad",
    area: "Civil Lines & District Courts",
    experienceYears: 10,
    qualification: "LL.B & Family Law Advocate",
    languages: "Urdu, English, Punjabi",
    licenseNumber: "FSD-BAR-134",
    feeRange: "PKR 14,000 - 22,000",
    bio: "Providing discreet same-day Court Marriage legal registration and Union Council NADRA MRC guidance in Faisalabad.",
    phoneNumber: SHARED_PHONE,
    whatsappNumber: SHARED_PHONE,
    isVerified: true,
    isActive: true,
    services: [{ serviceType: "COURT_MARRIAGE", startingFee: 14000 }],
  },
];

async function main() {
  console.log("Running BookMyNikah database seeder...");

  const adminEmail = process.env.ADMIN_EMAIL || "admin@bookmynikah.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123456";
  const adminName = process.env.ADMIN_NAME || "BookMyNikah Admin";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });

  console.log(`Admin user ensured: ${adminEmail}`);

  // Remove legacy duplicate-image sample entries if present
  await prisma.nikahKhwan.deleteMany({
    where: { slug: { in: DUPLICATE_LEGACY_SLUGS } },
  });

  for (const nk of SAMPLE_NIKAH_KHWANS) {
    const existing = await prisma.nikahKhwan.findUnique({
      where: { slug: nk.slug },
      select: { id: true },
    });

    if (!existing) {
      await prisma.nikahKhwan.create({
        data: {
          slug: nk.slug,
          name: nk.name,
          avatarUrl: nk.avatarUrl,
          city: nk.city,
          area: nk.area,
          experienceYears: nk.experienceYears,
          qualification: nk.qualification,
          languages: nk.languages,
          licenseNumber: nk.licenseNumber,
          feeRange: nk.feeRange,
          bio: nk.bio,
          phoneNumber: nk.phoneNumber,
          whatsappNumber: nk.whatsappNumber,
          isVerified: nk.isVerified,
          isActive: nk.isActive,
          services: {
            create: nk.services.map((s) => ({
              serviceType: s.serviceType,
              startingFee: s.startingFee,
            })),
          },
        },
      });
    } else {
      // Ensure unique avatarUrl, updated services, and shared phone/WhatsApp
      await prisma.nikahKhwan.update({
        where: { id: existing.id },
        data: {
          avatarUrl: nk.avatarUrl,
          phoneNumber: SHARED_PHONE,
          whatsappNumber: SHARED_PHONE,
          services: {
            deleteMany: {},
            create: nk.services.map((s) => ({
              serviceType: s.serviceType,
              startingFee: s.startingFee,
            })),
          },
        },
      });
    }
  }

  // Ensure every Nikah Khwan / Lawyer in the DB uses the official phone & WhatsApp
  await prisma.nikahKhwan.updateMany({
    data: {
      phoneNumber: SHARED_PHONE,
      whatsappNumber: SHARED_PHONE,
    },
  });

  console.log(`Sample Nikah Khwans ensured (${SAMPLE_NIKAH_KHWANS.length}).`);

  const SAMPLE_BLOGS = [
    {
      slug: "complete-guide-to-online-nikah-in-pakistan",
      title:
        "Complete Guide to Online Nikah in Pakistan: Shariah, Witnesses & Legal Registration",
      excerpt:
        "How overseas and long-distance couples conduct a valid, Shariah-compliant Online Nikah in Pakistan with proper witnesses, Wakeel authorization, and Union Council registration.",
      coverImage: "/images/blogs/blog-online-nikah.jpg",
      category: "Online Nikah",
      readTimeMinutes: 5,
      authorName: "Book My Nikah Editorial",
      publishedAt: new Date("2026-12-20T10:00:00Z"),
      content: `Online Nikah has become a practical solution for Pakistani couples separated by visa timelines, work commitments, or international travel. When conducted properly through a licensed Nikah Registrar, it fulfills both Islamic Shariah principles and Pakistani family law.

## Is Online Nikah Valid in Islam and Pakistani Law?

Yes. Under Islamic jurisprudence and the Muslim Family Laws Ordinance (MFLO) 1961, a valid Nikah requires clear offer and acceptance (Ijab-o-Qubool), mutual consent, agreed Haq Mehr, and two adult sane Muslim witnesses. When one or both partners are abroad, Pakistani law recognizes the marriage through a formal proxy representative (Wakeel) alongside live video verification on platforms such as Google Meet or Zoom.

## Step-by-Step Online Nikah Process

1. **Choose a Licensed Nikah Khwan:** Select a verified Nikah Registrar in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, or Multan who offers Online Nikah services.
2. **Prepare Identification & Witness Details:** Share clear copies of CNICs or NICOPs for the bride, groom, and two adult witnesses.
3. **Appoint a Wakeel (Proxy) if Overseas:** If a partner is outside Pakistan, a Special Power of Attorney (Wakalat Nama) authorizes a trusted family member or representative in Pakistan to sign on their behalf.
4. **Live Video Ceremony:** Both families join the scheduled video call where the Nikah Khwan recites the Khutbah, confirms consent and Haq Mehr, and completes Ijab-o-Qubool in front of the witnesses.
5. **Union Council Registration & NADRA MRC:** The licensed registrar enters the signed Nikah Nama into the Union Council record so you can obtain your computerized NADRA Marriage Registration Certificate (MRC).

## Tips for a Smooth Ceremony

Confirm time zones, test audio and video clarity a day prior, and verify that both witnesses will be physically present with the Nikah Khwan at the time of signing.`,
    },
    {
      slug: "how-to-verify-nikah-khwan-license-pakistan",
      title:
        "How to Verify a Registered Nikah Khwan & Nikah Nama in Pakistan",
      excerpt:
        "Avoid unregistered clerics and delayed paperwork. Learn what credentials, Union Council licenses, and Nikah Nama stamps to check before booking your Nikah Khwan.",
      coverImage: "/images/blogs/blog-verify-nikah.jpg",
      category: "Verification",
      readTimeMinutes: 4,
      authorName: "Book My Nikah Editorial",
      publishedAt: new Date("2026-12-22T10:00:00Z"),
      content: `Booking an experienced Nikah Khwan is about more than reciting the Khutbah—under Section 5 of the Muslim Family Laws Ordinance 1961, every marriage in Pakistan must be officially registered with the Union Council. Working with an unlicensed person can cause serious delays when applying for a NADRA Marriage Registration Certificate or spouse visa.

## 4 Credentials Every Verified Nikah Khwan Should Have

- **Valid CNIC:** Confirms the officiant's legal identity.
- **Union Council Nikah Registrar License:** Official authorization issued by the local Union Council or Municipal Corporation (for example, in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, or Multan).
- **Official Register & Serialized Nikah Nama:** Registered Nikah Khwans maintain numbered government Nikah registers (Form II) rather than unnumbered loose sheets.
- **Islamic Seminary / Academic Qualification:** Formal training such as Dars-e-Nizami or Shahadat-ul-Alamiyah ensures the religious ceremony is conducted with accuracy and dignity.

## How Book My Nikah Helps

Every Nikah Khwan carrying a Verified badge on Book My Nikah has submitted their CNIC, Union Council license, and qualification certificates for administrative review. Before finalizing your date, always confirm the registrar's Union Council number and ask when the signed Nikah Nama will be submitted for computerized entry.`,
    },
    {
      slug: "nadra-marriage-registration-certificate-mrc-guide",
      title:
        "NADRA Marriage Registration Certificate (MRC) & Court Marriage Documents Checklist",
      excerpt:
        "A clear checklist of documents required for Traditional Nikah, Court Marriage, and obtaining your NADRA computerized Marriage Registration Certificate in Pakistan.",
      coverImage: "/images/blogs/blog-nadra-mrc.jpg",
      category: "Legal & Docs",
      readTimeMinutes: 5,
      authorName: "Book My Nikah Editorial",
      publishedAt: new Date("2026-12-24T10:00:00Z"),
      content: `Whether you are planning a Traditional Nikah at home or a civil Court Marriage, having your documents ready beforehand prevents last-minute delays and ensures your NADRA Marriage Registration Certificate (MRC) is issued smoothly.

## Essential Documents Checklist

- **Bride & Groom Identity:** Original valid CNICs or NICOPs (minimum age 18 as per provincial laws) plus 2–4 passport-sized photographs.
- **Two Adult Witnesses:** Original valid CNICs of at least two adult sane Muslim witnesses who will attend and sign the Nikah Nama.
- **Prior Marital Status (If Applicable):** Official Union Council Divorce Certificate or former spouse's Death Certificate if either partner was previously married.
- **Second Marriage Permission (If Applicable):** Written Arbitration Council permission under Section 6 of the MFLO 1961.

## Traditional Nikah vs. Court Marriage Registration

In a **Traditional Nikah**, the licensed Nikah Khwan completes the Nikah Nama at your home, masjid, or shadi hall and submits the record to the local Union Council. In a **Court Marriage**, the Nikah Registrar or family advocate records the marriage directly at their chambers or office on the same day.

## Obtaining Your NADRA MRC

Once the signed Nikah Nama is entered into the Union Council register, submit the original Urdu Nikah Nama along with copies of both spouses' CNICs to the Union Council secretary to receive your bilingual NADRA Marriage Registration Certificate—required for passport updates, banking, and embassy visa filings.`,
    },
  ];

  for (const post of SAMPLE_BLOGS) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        category: post.category,
        readTimeMinutes: post.readTimeMinutes,
        authorName: post.authorName,
        isPublished: true,
        publishedAt: post.publishedAt,
      },
      create: {
        ...post,
        isPublished: true,
      },
    });
  }

  console.log(`Sample blog posts ensured (${SAMPLE_BLOGS.length}).`);
  console.log("BookMyNikah database seeder completed.");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
