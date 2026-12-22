import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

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

    await db.siteSetting.upsert({
      where: { key: "ga_measurement_id" },
      update: { value: gaMeasurementId },
      create: { key: "ga_measurement_id", value: gaMeasurementId },
    });

    return NextResponse.json({
      settings: { gaMeasurementId },
    });
  } catch (error) {
    console.error("PUT /api/admin/settings error:", error);
    return NextResponse.json(
      { error: "Failed to save settings." },
      { status: 500 }
    );
  }
}
