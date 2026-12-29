import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await db.contactEvent.deleteMany({});
    return NextResponse.json({
      ok: true,
      deletedCount: result.count,
    });
  } catch (error) {
    console.error("POST /api/admin/settings/reset-counts error:", error);
    return NextResponse.json(
      { error: "Failed to reset Call & WhatsApp counts." },
      { status: 500 }
    );
  }
}
