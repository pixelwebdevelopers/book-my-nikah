import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

const ALLOWED_STATUSES = new Set(["NEW", "IN_PROGRESS", "RESOLVED"]);

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const where =
      status && ALLOWED_STATUSES.has(status) ? { status } : undefined;

    const [inquiries, totalCount, newCount, inProgressCount, resolvedCount] =
      await Promise.all([
        db.supportInquiry.findMany({
          where,
          orderBy: { createdAt: "desc" },
        }),
        db.supportInquiry.count(),
        db.supportInquiry.count({ where: { status: "NEW" } }),
        db.supportInquiry.count({ where: { status: "IN_PROGRESS" } }),
        db.supportInquiry.count({ where: { status: "RESOLVED" } }),
      ]);

    return NextResponse.json({
      inquiries,
      counts: {
        total: totalCount,
        NEW: newCount,
        IN_PROGRESS: inProgressCount,
        RESOLVED: resolvedCount,
      },
    });
  } catch (error) {
    console.error("Fetch support inquiries error:", error);
    return NextResponse.json(
      { error: "Failed to load support inquiries." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = Number(body.id);
    const status = typeof body.status === "string" ? body.status : "";

    if (!Number.isInteger(id) || id <= 0 || !ALLOWED_STATUSES.has(status)) {
      return NextResponse.json(
        { error: "Invalid inquiry id or status." },
        { status: 400 }
      );
    }

    const updated = await db.supportInquiry.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ inquiry: updated });
  } catch (error) {
    console.error("Update support inquiry error:", error);
    return NextResponse.json(
      { error: "Failed to update inquiry status." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: "Invalid inquiry id." }, { status: 400 });
    }

    await db.supportInquiry.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Delete support inquiry error:", error);
    return NextResponse.json(
      { error: "Failed to delete inquiry." },
      { status: 500 }
    );
  }
}
