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
      select: {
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
      },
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
      select: {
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
      },
      orderBy: [{ isVerified: "desc" }, { experienceYears: "desc" }],
    });
  } catch {
    return [];
  }
}
