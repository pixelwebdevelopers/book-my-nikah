import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { SHOW_CALL_STATS_SETTING_KEY } from "@/lib/admin-settings";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const settings = await db.siteSetting.findMany();
    const map: Record<string, string> = {};
    for (const s of settings) {
      map[s.key] = s.value;
    }
    return NextResponse.json({
      settings: {
        gaMeasurementId:
          map.ga_measurement_id || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
        showCallStatsInAdmin: map[SHOW_CALL_STATS_SETTING_KEY] === "true",
      },
    });
  } catch (error) {
    console.error("GET /api/admin/settings error:", error);
    return NextResponse.json(
      { error: "Failed to load settings." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const gaMeasurementId =
      typeof body.gaMeasurementId === "string"
        ? body.gaMeasurementId.trim()
        : "";
    const showCallStatsInAdmin = Boolean(body.showCallStatsInAdmin);

    await Promise.all([
      db.siteSetting.upsert({
        where: { key: "ga_measurement_id" },
        update: { value: gaMeasurementId },
        create: { key: "ga_measurement_id", value: gaMeasurementId },
      }),
      db.siteSetting.upsert({
        where: { key: SHOW_CALL_STATS_SETTING_KEY },
        update: { value: showCallStatsInAdmin ? "true" : "false" },
        create: {
          key: SHOW_CALL_STATS_SETTING_KEY,
          value: showCallStatsInAdmin ? "true" : "false",
        },
      }),
    ]);

    return NextResponse.json({
      settings: { gaMeasurementId, showCallStatsInAdmin },
    });
  } catch (error) {
    console.error("PUT /api/admin/settings error:", error);
    return NextResponse.json(
      { error: "Failed to save settings." },
      { status: 500 }
    );
  }
}
