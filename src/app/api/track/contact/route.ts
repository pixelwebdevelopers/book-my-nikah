import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/db";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/nikah-khwan";
import type { ContactChannel, Prisma, ServiceType } from "@prisma/client";

const DEDUPE_WINDOW_DAYS = 15;
const DEDUPE_WINDOW_SECONDS = DEDUPE_WINDOW_DAYS * 24 * 60 * 60;
const DEDUPE_WINDOW_MS = DEDUPE_WINDOW_SECONDS * 1000;
const VISITOR_COOKIE_NAME = "bmn_vid";
const VISITOR_ID_REGEX = /^[a-f0-9]{32}$/;

function extractClientIp(headers: Headers): string {
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return headers.get("x-real-ip")?.trim() || "";
}

export async function POST(request: NextRequest) {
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
        { error: "Nikah Khawan not found." },
        { status: 404 }
      );
    }

    const ip = extractClientIp(request.headers);
    const visitorIpHash = ip
      ? crypto.createHash("sha256").update(ip).digest("hex")
      : null;

    const existingCookieId = request.cookies.get(VISITOR_COOKIE_NAME)?.value;
    const hasValidCookie =
      typeof existingCookieId === "string" &&
      VISITOR_ID_REGEX.test(existingCookieId);
    const visitorId = hasValidCookie
      ? existingCookieId
      : crypto.randomBytes(16).toString("hex");

    const validServices = new Set([
      "TRADITIONAL_NIKAH",
      "ONLINE_NIKAH",
      "COURT_MARRIAGE",
    ]);
    const serviceType =
      typeof body.serviceType === "string" && validServices.has(body.serviceType)
        ? (body.serviceType as ServiceType)
        : null;

    // Count only the first contact (Call or WhatsApp) per visitor across the platform for 15 days
    const identityFilters: Prisma.ContactEventWhereInput[] = [];
    if (hasValidCookie) {
      identityFilters.push({ visitorId });
    }
    if (visitorIpHash) {
      identityFilters.push({ visitorIpHash });
    }

    let isDuplicate = false;
    if (identityFilters.length > 0) {
      const cutoff = new Date(Date.now() - DEDUPE_WINDOW_MS);
      const existingLead = await db.contactEvent.findFirst({
        where: {
          createdAt: { gte: cutoff },
          OR: identityFilters,
        },
        orderBy: { createdAt: "asc" },
        select: { id: true },
      });
      if (existingLead) {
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
          visitorId,
          visitorIpHash,
          userAgent: request.headers.get("user-agent")?.slice(0, 500) || null,
          referrer: request.headers.get("referer")?.slice(0, 500) || null,
        },
      });
    }

    const redirectUrl =
      channel === "CALL"
        ? buildTelUrl(nk.phoneNumber)
        : buildWhatsAppUrl(nk.whatsappNumber, nk.name, {
            serviceType,
            city: typeof body.city === "string" ? body.city.trim() : null,
            refererUrl: request.headers.get("referer"),
          });

    const response = NextResponse.json({
      redirectUrl,
      deduplicated: isDuplicate,
    });

    if (!hasValidCookie) {
      response.cookies.set(VISITOR_COOKIE_NAME, visitorId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: DEDUPE_WINDOW_SECONDS,
        secure: process.env.NODE_ENV === "production",
      });
    }

    return response;
  } catch (error) {
    console.error("POST /api/track/contact error:", error);
    return NextResponse.json(
      { error: "Failed to track contact action." },
      { status: 500 }
    );
  }
}
