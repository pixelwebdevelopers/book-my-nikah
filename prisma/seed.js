/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");

// Load environment variables using Next.js built-in env loader
try {
  const { loadEnvConfig } = require("@next/env");
  loadEnvConfig(process.cwd());
} catch {
  // Fallback to existing process.env
}

const prisma = new PrismaClient();

async function main() {
  console.log("Running BookMyNikah database seeder...");
  // Add idempotent upserts here once Prisma models are defined.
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
