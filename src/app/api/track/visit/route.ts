import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const path = typeof body.path === "string" ? body.path.slice(0, 500) : "/";
    const nikahKhwanId =
      typeof body.nikahKhwanId === "number" && Number.isInteger(body.nikahKhwanId)
        ? body.nikahKhwanId
        : null;
    const sessionId =
      typeof body.sessionId === "string" ? body.sessionId.slice(0, 64) : null;

    await db.pageView.create({
      data: {
        path,
        nikahKhwanId,
        sessionId,
        userAgent: request.headers.get("user-agent")?.slice(0, 500) || null,
        referrer: request.headers.get("referer")?.slice(0, 500) || null,
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
