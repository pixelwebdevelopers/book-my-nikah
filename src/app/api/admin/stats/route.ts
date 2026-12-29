import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { parseAdminDateRange } from "@/lib/admin-date-range";
import { getAdminFeatureSettings } from "@/lib/admin-settings";
import { fetchGa4VisitorSummary } from "@/lib/google-apis";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const range = parseAdminDateRange(searchParams);
    const dateFilter = range.filter;
    const gaStartDate = dateFilter?.gte
      ? dateFilter.gte.toISOString().slice(0, 10)
      : "2024-01-01";
    const gaEndDate = dateFilter?.lte
      ? dateFilter.lte.toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10);

    const [
      featureSettings,
      ga4Summary,
      totalNikahKhwans,
      activeNikahKhwans,
      verifiedNikahKhwans,
      contactEvents,
      totalPageViews,
      uniqueSessions,
      topPagesRaw,
      byService,
      topKhwansRaw,
      recentContacts,
    ] = await Promise.all([
      getAdminFeatureSettings(),
      fetchGa4VisitorSummary(gaStartDate, gaEndDate),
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
      db.pageView.groupBy({
        by: ["sessionId"],
        where: {
          ...(dateFilter ? { createdAt: dateFilter } : {}),
          sessionId: { not: null },
        },
      }),
      db.pageView.groupBy({
        by: ["path"],
        where: dateFilter ? { createdAt: dateFilter } : undefined,
        _count: { id: true },
        orderBy: { _count: { id: "desc" } },
        take: 10,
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
    const dailyMap = new Map<
      string,
      { date: string; calls: number; whatsapp: number }
    >();

    // Seed continuous timeline for today, yesterday, 7d, and 30d so zero-event days are visible
    if (range.seedDates) {
      for (const d of range.seedDates) {
        dailyMap.set(d, { date: d, calls: 0, whatsapp: 0 });
      }
    }

    const perKhwanMap = new Map<number, { calls: number; whatsapp: number }>();
    const cityMap = new Map<string, { city: string; calls: number; whatsapp: number }>();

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

      if (ev.city) {
        const cEntry = cityMap.get(ev.city) || {
          city: ev.city,
          calls: 0,
          whatsapp: 0,
        };
        if (ev.channel === "CALL") cEntry.calls += 1;
        if (ev.channel === "WHATSAPP") cEntry.whatsapp += 1;
        cityMap.set(ev.city, cEntry);
      }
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

    const cityBreakdown = Array.from(cityMap.values())
      .map((c) => ({ ...c, total: c.calls + c.whatsapp }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 8);

    return NextResponse.json({
      settings: featureSettings,
      summary: {
        totalNikahKhwans,
        activeNikahKhwans,
        verifiedNikahKhwans,
        totalCalls,
        totalWhatsapp,
        totalContacts: totalCalls + totalWhatsapp,
        totalVisitors: ga4Summary ? ga4Summary.screenPageViews : totalPageViews,
        uniqueVisitors: ga4Summary
          ? ga4Summary.activeUsers
          : uniqueSessions.length,
        visitorsSource: ga4Summary ? "ga4" : "db",
      },
      dailySeries: Array.from(dailyMap.values()),
      servicesBreakdown: byService.map((s) => ({
        serviceType: s.serviceType,
        count: s._count.id,
      })),
      cityBreakdown,
      topPages: topPagesRaw.map((p) => ({
        path: p.path,
        views: p._count.id,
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
