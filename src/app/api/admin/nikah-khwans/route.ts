import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { serializeSecondaryCities, slugifyName } from "@/lib/nikah-khwan";
import type { ServiceType, DocumentType } from "@prisma/client";

function parseDateRange(searchParams: URLSearchParams) {
  const period = searchParams.get("period") || "30d";
  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");

  if (fromParam || toParam) {
    const from = fromParam ? new Date(`${fromParam}T00:00:00.000Z`) : undefined;
    const to = toParam ? new Date(`${toParam}T23:59:59.999Z`) : undefined;
    return {
      gte: from && !Number.isNaN(from.getTime()) ? from : undefined,
      lte: to && !Number.isNaN(to.getTime()) ? to : undefined,
    };
  }

  if (period === "7d") {
    return { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  }
  if (period === "30d") {
    return { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }
  if (period === "90d") {
    return { gte: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) };
  }
  return undefined;
}

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() || "";
    const city = searchParams.get("city")?.trim() || "";
    const service = searchParams.get("service")?.trim() || "";
    const dateFilter = parseDateRange(searchParams);

    const nikahKhwans = await db.nikahKhwan.findMany({
      where: {
        ...(search
          ? {
              OR: [
                { name: { contains: search } },
                { city: { contains: search } },
                { area: { contains: search } },
              ],
            }
          : {}),
        ...(city ? { city } : {}),
        ...(service
          ? {
              services: {
                some: {
                  serviceType: service as ServiceType,
                },
              },
            }
          : {}),
      },
      include: {
        services: true,
        documents: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const eventCounts = await db.contactEvent.groupBy({
      by: ["nikahKhwanId", "channel"],
      where: dateFilter ? { createdAt: dateFilter } : undefined,
      _count: { id: true },
    });

    const countMap = new Map<number, { calls: number; whatsapp: number }>();
    for (const row of eventCounts) {
      const current = countMap.get(row.nikahKhwanId) || {
        calls: 0,
        whatsapp: 0,
      };
      if (row.channel === "CALL") current.calls += row._count.id;
      if (row.channel === "WHATSAPP") current.whatsapp += row._count.id;
      countMap.set(row.nikahKhwanId, current);
    }

    const items = nikahKhwans.map((nk) => {
      const stats = countMap.get(nk.id) || { calls: 0, whatsapp: 0 };
      return {
        ...nk,
        stats: {
          calls: stats.calls,
          whatsapp: stats.whatsapp,
          totalContacts: stats.calls + stats.whatsapp,
        },
      };
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error("GET /api/admin/nikah-khwans error:", error);
    return NextResponse.json(
      { error: "Failed to load Nikah Khwans." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const city = typeof body.city === "string" ? body.city.trim() : "";
    const area = typeof body.area === "string" ? body.area.trim() : "";
    const phoneNumber =
      typeof body.phoneNumber === "string" ? body.phoneNumber.trim() : "";
    const whatsappNumber =
      typeof body.whatsappNumber === "string" ? body.whatsappNumber.trim() : "";

    if (!name || !city || !area || !phoneNumber || !whatsappNumber) {
      return NextResponse.json(
        {
          error:
            "Name, city, area, phone number, and WhatsApp number are required.",
        },
        { status: 400 }
      );
    }

    if (
      phoneNumber.replace(/\D/g, "").length < 7 ||
      whatsappNumber.replace(/\D/g, "").length < 7
    ) {
      return NextResponse.json(
        { error: "Phone and WhatsApp numbers must contain at least 7 digits." },
        { status: 400 }
      );
    }

    const rawServices: Array<{
      serviceType: ServiceType;
      startingFee?: number | null;
      notes?: string | null;
    }> = Array.isArray(body.services) ? body.services : [];

    const serviceMap = new Map<
      ServiceType,
      { serviceType: ServiceType; startingFee?: number | null; notes?: string | null }
    >();
    for (const s of rawServices) {
      if (s && s.serviceType) serviceMap.set(s.serviceType, s);
    }
    const servicesInput = Array.from(serviceMap.values());

    if (servicesInput.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one Nikah service." },
        { status: 400 }
      );
    }

    const documentsInput: Array<{
      title: string;
      documentType: DocumentType;
      fileUrl: string;
      fileName: string;
      fileSize?: number | null;
      mimeType?: string | null;
    }> = Array.isArray(body.documents) ? body.documents : [];

    const baseSlug = slugifyName(name, city) || `nikah-khwan-${Date.now()}`;
    const existingSlug = await db.nikahKhwan.findUnique({
      where: { slug: baseSlug },
    });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const created = await db.nikahKhwan.create({
      data: {
        slug,
        name,
        avatarUrl:
          typeof body.avatarUrl === "string" && body.avatarUrl.trim()
            ? body.avatarUrl.trim()
            : null,
        city,
        secondaryCities: serializeSecondaryCities(body.secondaryCities, city),
        area,
        experienceYears: Number(body.experienceYears) || 0,
        qualification:
          typeof body.qualification === "string"
            ? body.qualification.trim() || null
            : null,
        languages:
          typeof body.languages === "string"
            ? body.languages.trim() || null
            : null,
        licenseNumber:
          typeof body.licenseNumber === "string"
            ? body.licenseNumber.trim() || null
            : null,
        feeRange:
          typeof body.feeRange === "string"
            ? body.feeRange.trim() || null
            : null,
        bio: typeof body.bio === "string" ? body.bio.trim() || null : null,
        phoneNumber,
        whatsappNumber,
        isVerified: Boolean(body.isVerified),
        isActive: body.isActive !== false,
        services: {
          create: servicesInput.map((s) => ({
            serviceType: s.serviceType,
            startingFee:
              typeof s.startingFee === "number" && !Number.isNaN(s.startingFee)
                ? s.startingFee
                : null,
            notes: s.notes || null,
          })),
        },
        documents: {
          create: documentsInput.map((doc) => ({
            title: doc.title,
            documentType: doc.documentType || "OTHER",
            fileUrl: doc.fileUrl,
            fileName: doc.fileName,
            fileSize: doc.fileSize ?? null,
            mimeType: doc.mimeType ?? null,
          })),
        },
      },
      include: {
        services: true,
        documents: true,
      },
    });

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/nikah-khwans error:", error);
    return NextResponse.json(
      { error: "Failed to create Nikah Khwan." },
      { status: 500 }
    );
  }
}
