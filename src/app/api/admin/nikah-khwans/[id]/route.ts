import { NextResponse } from "next/server";
import { unlink } from "fs/promises";
import path from "path";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { parseAdminDateRange } from "@/lib/admin-date-range";
import { getAdminFeatureSettings } from "@/lib/admin-settings";
import { serializeSecondaryCities } from "@/lib/nikah-khwan";
import type { ServiceType, DocumentType } from "@prisma/client";

async function removeLocalUpload(fileUrl: string | null | undefined) {
  if (!fileUrl || !fileUrl.startsWith("/api/uploads/")) return;
  const relative = fileUrl.replace("/api/uploads/", "");
  await db.uploadedFile
    .deleteMany({ where: { storageKey: relative } })
    .catch(() => {});
  const baseDir = path.resolve(process.cwd(), "storage", "uploads");
  const target = path.resolve(baseDir, relative);
  if (!target.startsWith(baseDir + path.sep)) return;
  await unlink(target).catch(() => {});
}

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const nikahKhwanId = Number(id);
  if (!Number.isInteger(nikahKhwanId) || nikahKhwanId <= 0) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const dateFilter = parseAdminDateRange(searchParams).filter;

    const item = await db.nikahKhwan.findUnique({
      where: { id: nikahKhwanId },
      include: {
        services: true,
        documents: true,
      },
    });

    if (!item) {
      return NextResponse.json(
        { error: "Nikah Khawan not found" },
        { status: 404 }
      );
    }

    const [periodEvents, allTimeEvents, profileViews] = await Promise.all([
      db.contactEvent.findMany({
        where: {
          nikahKhwanId,
          ...(dateFilter ? { createdAt: dateFilter } : {}),
        },
        orderBy: { createdAt: "desc" },
        take: 100,
      }),
      db.contactEvent.groupBy({
        by: ["channel"],
        where: { nikahKhwanId },
        _count: { id: true },
      }),
      db.pageView.count({
        where: {
          nikahKhwanId,
          ...(dateFilter ? { createdAt: dateFilter } : {}),
        },
      }),
    ]);

    const periodCalls = periodEvents.filter((e) => e.channel === "CALL").length;
    const periodWhatsapp = periodEvents.filter(
      (e) => e.channel === "WHATSAPP"
    ).length;

    let allTimeCalls = 0;
    let allTimeWhatsapp = 0;
    for (const row of allTimeEvents) {
      if (row.channel === "CALL") allTimeCalls = row._count.id;
      if (row.channel === "WHATSAPP") allTimeWhatsapp = row._count.id;
    }

    const featureSettings = await getAdminFeatureSettings();

    return NextResponse.json({
      settings: featureSettings,
      item,
      stats: {
        period: {
          calls: periodCalls,
          whatsapp: periodWhatsapp,
          totalContacts: periodCalls + periodWhatsapp,
          profileViews,
        },
        allTime: {
          calls: allTimeCalls,
          whatsapp: allTimeWhatsapp,
          totalContacts: allTimeCalls + allTimeWhatsapp,
        },
        recentEvents: periodEvents.slice(0, 25),
      },
    });
  } catch (error) {
    console.error("GET /api/admin/nikah-khwans/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to load Nikah Khawan details." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const nikahKhwanId = Number(id);
  if (!Number.isInteger(nikahKhwanId) || nikahKhwanId <= 0) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const body = await request.json();

    if (
      typeof body.phoneNumber === "string" &&
      body.phoneNumber.replace(/\D/g, "").length < 7
    ) {
      return NextResponse.json(
        { error: "Phone number must contain at least 7 digits." },
        { status: 400 }
      );
    }

    if (
      typeof body.whatsappNumber === "string" &&
      body.whatsappNumber.replace(/\D/g, "").length < 7
    ) {
      return NextResponse.json(
        { error: "WhatsApp number must contain at least 7 digits." },
        { status: 400 }
      );
    }

    let servicesInput:
      | Array<{
          serviceType: ServiceType;
          startingFee?: number | null;
          notes?: string | null;
        }>
      | undefined;

    if (Array.isArray(body.services)) {
      const map = new Map<
        ServiceType,
        { serviceType: ServiceType; startingFee?: number | null; notes?: string | null }
      >();
      for (const s of body.services) {
        if (s && s.serviceType) map.set(s.serviceType, s);
      }
      servicesInput = Array.from(map.values());
      if (servicesInput.length === 0) {
        return NextResponse.json(
          { error: "Please select at least one Nikah service." },
          { status: 400 }
        );
      }
    }

    const documentsInput:
      | Array<{
          title: string;
          documentType: DocumentType;
          fileUrl: string;
          fileName: string;
          fileSize?: number | null;
          mimeType?: string | null;
        }>
      | undefined = Array.isArray(body.documents) ? body.documents : undefined;

    const existingRecord =
      body.secondaryCities !== undefined
        ? await db.nikahKhwan.findUnique({
            where: { id: nikahKhwanId },
            select: { city: true },
          })
        : null;
    const effectiveCity =
      typeof body.city === "string"
        ? body.city.trim()
        : existingRecord?.city;

    const updated = await db.$transaction(async (tx) => {
      if (servicesInput) {
        await tx.nikahKhwanService.deleteMany({ where: { nikahKhwanId } });
      }
      if (documentsInput) {
        await tx.nikahKhwanDocument.deleteMany({ where: { nikahKhwanId } });
      }

      return tx.nikahKhwan.update({
        where: { id: nikahKhwanId },
        data: {
          ...(typeof body.name === "string" ? { name: body.name.trim() } : {}),
          ...(body.avatarUrl !== undefined
            ? { avatarUrl: body.avatarUrl || null }
            : {}),
          ...(typeof body.city === "string" ? { city: body.city.trim() } : {}),
          ...(body.secondaryCities !== undefined
            ? {
                secondaryCities: serializeSecondaryCities(
                  body.secondaryCities,
                  effectiveCity
                ),
              }
            : {}),
          ...(typeof body.area === "string" ? { area: body.area.trim() } : {}),
          ...(body.experienceYears !== undefined
            ? { experienceYears: Number(body.experienceYears) || 0 }
            : {}),
          ...(body.qualification !== undefined
            ? { qualification: body.qualification || null }
            : {}),
          ...(body.languages !== undefined
            ? { languages: body.languages || null }
            : {}),
          ...(body.licenseNumber !== undefined
            ? { licenseNumber: body.licenseNumber || null }
            : {}),
          ...(body.feeRange !== undefined
            ? { feeRange: body.feeRange || null }
            : {}),
          ...(body.bio !== undefined ? { bio: body.bio || null } : {}),
          ...(typeof body.phoneNumber === "string"
            ? { phoneNumber: body.phoneNumber.trim() }
            : {}),
          ...(typeof body.whatsappNumber === "string"
            ? { whatsappNumber: body.whatsappNumber.trim() }
            : {}),
          ...(typeof body.isVerified === "boolean"
            ? { isVerified: body.isVerified }
            : {}),
          ...(typeof body.isActive === "boolean"
            ? { isActive: body.isActive }
            : {}),
          ...(servicesInput
            ? {
                services: {
                  create: servicesInput.map((s) => ({
                    serviceType: s.serviceType,
                    startingFee:
                      typeof s.startingFee === "number" &&
                      !Number.isNaN(s.startingFee)
                        ? s.startingFee
                        : null,
                    notes: s.notes || null,
                  })),
                },
              }
            : {}),
          ...(documentsInput
            ? {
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
              }
            : {}),
        },
        include: {
          services: true,
          documents: true,
        },
      });
    });

    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error("PATCH /api/admin/nikah-khwans/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update Nikah Khawan." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const nikahKhwanId = Number(id);
  if (!Number.isInteger(nikahKhwanId) || nikahKhwanId <= 0) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const existing = await db.nikahKhwan.findUnique({
      where: { id: nikahKhwanId },
      select: {
        avatarUrl: true,
        documents: { select: { fileUrl: true } },
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Nikah Khawan not found." },
        { status: 404 }
      );
    }

    await db.nikahKhwan.delete({ where: { id: nikahKhwanId } });

    // Best-effort cleanup of uploaded files on disk
    await Promise.all([
      removeLocalUpload(existing.avatarUrl),
      ...existing.documents.map((d) => removeLocalUpload(d.fileUrl)),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/nikah-khwans/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete Nikah Khawan." },
      { status: 500 }
    );
  }
}
