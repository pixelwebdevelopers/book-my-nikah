import { NextResponse } from "next/server";
import { db } from "@/lib/db";

const BOT_UA_REGEX =
  /bot|crawl|spider|slurp|mediapartners|adsbot|bingpreview|facebookexternalhit|facebot|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|slackbot|applebot|yandex|baiduspider|duckduckbot|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|perplexitybot|amazonbot|oai-searchbot|qwenbot|tongyibot|ai2bot|headless|phantom|selenium|playwright|puppeteer|curl|wget|python-requests|python-urllib|axios|node-fetch|go-http-client|okhttp|httpclient|java\/|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|statuscake/i;

export async function POST(request: Request) {
  try {
    const ua = request.headers.get("user-agent") || "";
    if (!ua || BOT_UA_REGEX.test(ua)) {
      return NextResponse.json({ ok: true, skipped: "bot" });
    }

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
        userAgent: ua.slice(0, 500),
        referrer: request.headers.get("referer")?.slice(0, 500) || null,
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
