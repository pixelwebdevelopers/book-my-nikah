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

const SAMPLE_NIKAH_KHWANS = [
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
    phoneNumber: "+923001112201",
    whatsappNumber: "+923001112201",
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 10000 },
      { serviceType: "ONLINE_NIKAH", startingFee: 12000 },
    ],
  },
  {
    slug: "mufti-zubair-mahmood-lahore",
    name: "Mufti Zubair Mahmood",
    avatarUrl: "/images/scholars/scholar-2.jpg",
    city: "Lahore",
    area: "Johar Town & Bahria Town",
    experienceYears: 18,
    qualification: "Takhassus fil Fiqh & Civil Nikah Registrar",
    languages: "Urdu, English, Arabic",
    licenseNumber: "LHR-UC-208",
    feeRange: "PKR 12,000 - 25,000",
    bio: "Senior Mufti and government-registered Nikah Khwan specializing in Shariah-compliant traditional Nikah and complete court marriage documentation.",
    phoneNumber: "+923001112202",
    whatsappNumber: "+923001112202",
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 12000 },
      { serviceType: "COURT_MARRIAGE", startingFee: 18000 },
    ],
  },
  {
    slug: "qari-salman-farooq-karachi",
    name: "Qari Salman Farooq",
    avatarUrl: "/images/scholars/scholar-3.jpg",
    city: "Karachi",
    area: "Clifton & DHA Phase 6",
    experienceYears: 11,
    qualification: "Alimiyyah & Licensed Nikah Registrar",
    languages: "Urdu, English, Sindhi, Arabic",
    licenseNumber: "KHI-UC-089",
    feeRange: "PKR 10,000 - 18,000",
    bio: "Articulate bilingual Nikah Khwan conducting graceful English and Urdu Nikah khutbahs across Clifton, Defence, and PECHS in Karachi, plus international online Nikah.",
    phoneNumber: "+923001112203",
    whatsappNumber: "+923001112203",
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 10000 },
      { serviceType: "ONLINE_NIKAH", startingFee: 12000 },
    ],
  },
  {
    slug: "maulana-tariq-jamil-ansari-karachi",
    name: "Maulana Tariq Ansari",
    avatarUrl: "/images/scholars/scholar-1.jpg",
    city: "Karachi",
    area: "Gulshan-e-Iqbal & North Nazimabad",
    experienceYears: 16,
    qualification: "Shahadat-ul-Alamiyah & Nikah Registrar",
    languages: "Urdu, English, Arabic",
    licenseNumber: "KHI-UC-314",
    feeRange: "PKR 8,000 - 18,000",
    bio: "Trusted Karachi Nikah Khwan offering timely traditional Nikah ceremonies and legal court marriage registration with NADRA-ready Nikah Nama.",
    phoneNumber: "+923001112204",
    whatsappNumber: "+923001112204",
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 8000 },
      { serviceType: "COURT_MARRIAGE", startingFee: 16000 },
    ],
  },
  {
    slug: "mufti-usman-ghani-islamabad",
    name: "Mufti Usman Ghani",
    avatarUrl: "/images/scholars/scholar-2.jpg",
    city: "Islamabad",
    area: "F-7, F-10 & E-11",
    experienceYears: 15,
    qualification: "MA Islamic Studies & Registered Nikah Khwan",
    languages: "Urdu, English, Arabic, Pashto",
    licenseNumber: "ISB-UC-051",
    feeRange: "PKR 12,000 - 25,000",
    bio: "Serving Islamabad and Rawalpindi for 15+ years with verified Traditional Nikah, Online Nikah for overseas Pakistanis, and Court Marriage services.",
    phoneNumber: "+923001112205",
    whatsappNumber: "+923001112205",
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 12000 },
      { serviceType: "ONLINE_NIKAH", startingFee: 15000 },
      { serviceType: "COURT_MARRIAGE", startingFee: 20000 },
    ],
  },
  {
    slug: "allama-kamran-siddiqui-islamabad",
    name: "Allama Kamran Siddiqui",
    avatarUrl: "/images/scholars/scholar-3.jpg",
    city: "Islamabad",
    area: "G-11, Bahria Enclave & DHA",
    experienceYears: 9,
    qualification: "B.A. LL.B & Shariah Scholar",
    languages: "Urdu, English, Arabic",
    licenseNumber: "ISB-UC-119",
    feeRange: "PKR 10,000 - 20,000",
    bio: "Specialized in international Online Nikah ceremonies and legal Court Marriage documentation in Islamabad.",
    phoneNumber: "+923001112206",
    whatsappNumber: "+923001112206",
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "ONLINE_NIKAH", startingFee: 12000 },
      { serviceType: "COURT_MARRIAGE", startingFee: 18000 },
    ],
  },
  {
    slug: "maulana-imran-ashraf-faisalabad",
    name: "Maulana Imran Ashraf",
    avatarUrl: "/images/scholars/scholar-1.jpg",
    city: "Faisalabad",
    area: "Peoples Colony & Madina Town",
    experienceYears: 12,
    qualification: "Dars-e-Nizami & Licensed Nikah Registrar",
    languages: "Urdu, Punjabi, Arabic",
    licenseNumber: "FSD-UC-077",
    feeRange: "PKR 7,000 - 15,000",
    bio: "Respected Faisalabad Nikah Khwan available across Peoples Colony, Madina Town, and Canal Road for home, masjid, and banquet ceremonies.",
    phoneNumber: "+923001112207",
    whatsappNumber: "+923001112207",
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 7000 },
      { serviceType: "ONLINE_NIKAH", startingFee: 10000 },
    ],
  },
  {
    slug: "qari-bilal-hassan-faisalabad",
    name: "Qari Bilal Hassan",
    avatarUrl: "/images/scholars/scholar-3.jpg",
    city: "Faisalabad",
    area: "Samanabad & Civil Lines",
    experienceYears: 10,
    qualification: "Alimiyyah & Registered Nikah Khwan",
    languages: "Urdu, English, Punjabi",
    licenseNumber: "FSD-UC-134",
    feeRange: "PKR 8,000 - 16,000",
    bio: "Providing prompt Traditional Nikah and Court Marriage registration services in Faisalabad with verified Union Council registration.",
    phoneNumber: "+923001112208",
    whatsappNumber: "+923001112208",
    isVerified: true,
    isActive: true,
    services: [
      { serviceType: "TRADITIONAL_NIKAH", startingFee: 8000 },
      { serviceType: "COURT_MARRIAGE", startingFee: 15000 },
    ],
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
    }
  }

  console.log(`Sample Nikah Khwans ensured (${SAMPLE_NIKAH_KHWANS.length}).`);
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
