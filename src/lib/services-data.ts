import { db } from "@/lib/db";
import type { ServiceType } from "@prisma/client";

export interface PublicNikahKhwan {
  id: number;
  slug: string;
  name: string;
  avatarUrl: string | null;
  city: string;
  area: string;
  experienceYears: number;
  qualification: string | null;
  languages: string | null;
  isVerified: boolean;
  services: Array<{ serviceType: ServiceType; startingFee: number | null }>;
}

const PUBLIC_PROVIDER_SELECT = {
  id: true,
  slug: true,
  name: true,
  avatarUrl: true,
  city: true,
  area: true,
  experienceYears: true,
  qualification: true,
  languages: true,
  isVerified: true,
  services: {
    select: { serviceType: true, startingFee: true },
  },
} as const;

export async function getProvidersByService(
  serviceType: ServiceType,
  city?: string
): Promise<PublicNikahKhwan[]> {
  try {
    return await db.nikahKhwan.findMany({
      where: {
        isActive: true,
        ...(city ? { city } : {}),
        services: {
          some: { serviceType },
        },
      },
      select: PUBLIC_PROVIDER_SELECT,
      orderBy: [{ isVerified: "desc" }, { experienceYears: "desc" }],
    });
  } catch {
    return [];
  }
}

export async function getCourtMarriageProvidersWithCityFallback(
  city: string
): Promise<PublicNikahKhwan[]> {
  const courtProviders = await getProvidersByService("COURT_MARRIAGE", city);
  if (courtProviders.length > 0) {
    return courtProviders;
  }

  try {
    return await db.nikahKhwan.findMany({
      where: {
        isActive: true,
        city,
      },
      select: PUBLIC_PROVIDER_SELECT,
      orderBy: [{ isVerified: "desc" }, { experienceYears: "desc" }],
    });
  } catch {
    return [];
  }
}

export async function getAllActiveProviders(): Promise<PublicNikahKhwan[]> {
  try {
    return await db.nikahKhwan.findMany({
      where: { isActive: true },
      select: PUBLIC_PROVIDER_SELECT,
      orderBy: [{ isVerified: "desc" }, { experienceYears: "desc" }],
    });
  } catch {
    return [];
  }
}
