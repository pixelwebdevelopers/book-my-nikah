import { NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/db";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/nikah-khwan";
import type { ContactChannel, ServiceType } from "@prisma/client";

const DEDUPE_WINDOW_MS = 60 * 1000; // 60 seconds

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nikahKhwanId = Number(body.nikahKhwanId);
    const channel: ContactChannel | null =
      body.channel === "CALL" || body.channel === "WHATSAPP"
        ? body.channel
        : null;

    if (!Number.isInteger(nikahKhwanId) || nikahKhwanId <= 0 || !channel) {
      return NextResponse.json(
        { error: "Valid nikahKhwanId and channel (CALL or WHATSAPP) required." },
        { status: 400 }
      );
    }

    const nk = await db.nikahKhwan.findUnique({
      where: { id: nikahKhwanId, isActive: true },
      select: {
        id: true,
        name: true,
        city: true,
        phoneNumber: true,
        whatsappNumber: true,
      },
    });

    if (!nk) {
      return NextResponse.json(
        { error: "Nikah Khwan not found." },
        { status: 404 }
      );
    }

    const forwarded = request.headers.get("x-forwarded-for") || "";
    const ip = forwarded.split(",")[0]?.trim() || "";
    const visitorIpHash = ip
      ? crypto.createHash("sha256").update(ip).digest("hex")
      : null;

    const validServices = new Set([
      "TRADITIONAL_NIKAH",
      "ONLINE_NIKAH",
      "COURT_MARRIAGE",
    ]);
    const serviceType =
      typeof body.serviceType === "string" && validServices.has(body.serviceType)
        ? (body.serviceType as ServiceType)
        : null;

    // Prevent accidental double-click / rapid spam from inflating billable leads
    let isDuplicate = false;
    if (visitorIpHash) {
      const recent = await db.contactEvent.findFirst({
        where: {
          nikahKhwanId: nk.id,
          channel,
          visitorIpHash,
          createdAt: { gte: new Date(Date.now() - DEDUPE_WINDOW_MS) },
        },
        select: { id: true },
      });
      if (recent) {
        isDuplicate = true;
      }
    }

    if (!isDuplicate) {
      await db.contactEvent.create({
        data: {
          nikahKhwanId: nk.id,
          channel,
          serviceType,
          city: nk.city,
          visitorIpHash,
          userAgent: request.headers.get("user-agent")?.slice(0, 500) || null,
          referrer: request.headers.get("referer")?.slice(0, 500) || null,
        },
      });
    }

    const redirectUrl =
      channel === "CALL"
        ? buildTelUrl(nk.phoneNumber)
        : buildWhatsAppUrl(nk.whatsappNumber, nk.name);

    return NextResponse.json({ redirectUrl, deduplicated: isDuplicate });
  } catch (error) {
    console.error("POST /api/track/contact error:", error);
    return NextResponse.json(
      { error: "Failed to track contact action." },
      { status: 500 }
    );
  }
}
