import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

function getRange(searchParams: URLSearchParams) {
  const period = searchParams.get("period") || "30d";
  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");

  if (fromParam || toParam) {
    const gte = fromParam ? new Date(`${fromParam}T00:00:00.000Z`) : undefined;
    const lte = toParam ? new Date(`${toParam}T23:59:59.999Z`) : undefined;
    return {
      gte: gte && !Number.isNaN(gte.getTime()) ? gte : undefined,
      lte: lte && !Number.isNaN(lte.getTime()) ? lte : undefined,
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
    const dateFilter = getRange(searchParams);

    const [
      totalNikahKhwans,
      activeNikahKhwans,
      verifiedNikahKhwans,
      contactEvents,
      totalVisitors,
      byService,
      topKhwansRaw,
      recentContacts,
    ] = await Promise.all([
      db.nikahKhwan.count(),
      db.nikahKhwan.count({ where: { isActive: true } }),
      db.nikahKhwan.count({ where: { isVerified: true } }),
      db.contactEvent.findMany({
        where: dateFilter ? { createdAt: dateFilter } : undefined,
        select: {
          id: true,
          nikahKhwanId: true,
          channel: true,
          serviceType: true,
          city: true,
          createdAt: true,
        },
        orderBy: { createdAt: "asc" },
      }),
      db.pageView.count({
        where: dateFilter ? { createdAt: dateFilter } : undefined,
      }),
      db.nikahKhwanService.groupBy({
        by: ["serviceType"],
        _count: { id: true },
      }),
      db.nikahKhwan.findMany({
        select: {
          id: true,
          name: true,
          city: true,
          area: true,
          avatarUrl: true,
          isVerified: true,
          services: { select: { serviceType: true } },
        },
      }),
      db.contactEvent.findMany({
        where: dateFilter ? { createdAt: dateFilter } : undefined,
        include: {
          nikahKhwan: {
            select: { id: true, name: true, city: true, area: true },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 15,
      }),
    ]);

    let totalCalls = 0;
    let totalWhatsapp = 0;
    const dailyMap = new Map<string, { date: string; calls: number; whatsapp: number }>();
    const perKhwanMap = new Map<number, { calls: number; whatsapp: number }>();

    for (const ev of contactEvents) {
      if (ev.channel === "CALL") totalCalls += 1;
      if (ev.channel === "WHATSAPP") totalWhatsapp += 1;

      const dayKey = ev.createdAt.toISOString().slice(0, 10);
      const dayEntry = dailyMap.get(dayKey) || {
        date: dayKey,
        calls: 0,
        whatsapp: 0,
      };
      if (ev.channel === "CALL") dayEntry.calls += 1;
      if (ev.channel === "WHATSAPP") dayEntry.whatsapp += 1;
      dailyMap.set(dayKey, dayEntry);

      const nkEntry = perKhwanMap.get(ev.nikahKhwanId) || {
        calls: 0,
        whatsapp: 0,
      };
      if (ev.channel === "CALL") nkEntry.calls += 1;
      if (ev.channel === "WHATSAPP") nkEntry.whatsapp += 1;
      perKhwanMap.set(ev.nikahKhwanId, nkEntry);
    }

    const leaderboard = topKhwansRaw
      .map((nk) => {
        const counts = perKhwanMap.get(nk.id) || { calls: 0, whatsapp: 0 };
        return {
          ...nk,
          calls: counts.calls,
          whatsapp: counts.whatsapp,
          totalContacts: counts.calls + counts.whatsapp,
        };
      })
      .sort((a, b) => b.totalContacts - a.totalContacts)
      .slice(0, 10);

    return NextResponse.json({
      summary: {
        totalNikahKhwans,
        activeNikahKhwans,
        verifiedNikahKhwans,
        totalCalls,
        totalWhatsapp,
        totalContacts: totalCalls + totalWhatsapp,
        totalVisitors,
      },
      dailySeries: Array.from(dailyMap.values()),
      servicesBreakdown: byService.map((s) => ({
        serviceType: s.serviceType,
        count: s._count.id,
      })),
      leaderboard,
      recentContacts,
    });
  } catch (error) {
    console.error("GET /api/admin/stats error:", error);
    return NextResponse.json(
      { error: "Failed to load platform stats." },
      { status: 500 }
    );
  }
}
