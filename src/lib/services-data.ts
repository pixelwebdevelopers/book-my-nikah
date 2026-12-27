import { db } from "@/lib/db";
import { matchesSecondaryCity } from "@/lib/nikah-khwan";
import type { ServiceType } from "@prisma/client";

export interface PublicNikahKhwan {
  id: number;
  slug: string;
  name: string;
  avatarUrl: string | null;
  city: string;
  secondaryCities: string | null;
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
  secondaryCities: true,
  area: true,
  experienceYears: true,
  qualification: true,
  languages: true,
  isVerified: true,
  services: {
    select: { serviceType: true, startingFee: true },
  },
} as const;

function withDisplayCity(
  providers: PublicNikahKhwan[],
  displayCity: string
): PublicNikahKhwan[] {
  return providers.map((p) => ({
    ...p,
    city: displayCity,
    area: "",
  }));
}

export async function getProvidersByService(
  serviceType: ServiceType,
  city?: string
): Promise<PublicNikahKhwan[]> {
  try {
    const primary = await db.nikahKhwan.findMany({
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

    if (primary.length > 0 || !city) {
      return primary;
    }

    const candidates = await db.nikahKhwan.findMany({
      where: {
        isActive: true,
        secondaryCities: { not: null },
        services: {
          some: { serviceType },
        },
      },
      select: PUBLIC_PROVIDER_SELECT,
      orderBy: [{ isVerified: "desc" }, { experienceYears: "desc" }],
    });

    const fallback = candidates.filter((p) =>
      matchesSecondaryCity(p.secondaryCities, city)
    );
    return withDisplayCity(fallback, city);
  } catch {
    return [];
  }
}

export async function getCourtMarriageProvidersWithCityFallback(
  city?: string
): Promise<PublicNikahKhwan[]> {
  const courtProviders = await getProvidersByService("COURT_MARRIAGE", city);
  if (courtProviders.length > 0) {
    return courtProviders;
  }

  if (!city) {
    return getAllActiveProviders();
  }

  try {
    const primaryCityProviders = await db.nikahKhwan.findMany({
      where: {
        isActive: true,
        city,
      },
      select: PUBLIC_PROVIDER_SELECT,
      orderBy: [{ isVerified: "desc" }, { experienceYears: "desc" }],
    });

    if (primaryCityProviders.length > 0) {
      return primaryCityProviders;
    }

    const secondaryCandidates = await db.nikahKhwan.findMany({
      where: {
        isActive: true,
        secondaryCities: { not: null },
      },
      select: PUBLIC_PROVIDER_SELECT,
      orderBy: [{ isVerified: "desc" }, { experienceYears: "desc" }],
    });

    const fallback = secondaryCandidates.filter((p) =>
      matchesSecondaryCity(p.secondaryCities, city)
    );
    return withDisplayCity(fallback, city);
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
