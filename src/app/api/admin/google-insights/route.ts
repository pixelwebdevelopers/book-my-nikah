import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { fetchGoogleInsights } from "@/lib/google-apis";

function formatDateYmd(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const period = searchParams.get("period") || "30d";
  const days = period === "7d" ? 7 : period === "90d" ? 90 : 30;

  const end = new Date();
  const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000);

  const data = await fetchGoogleInsights(
    formatDateYmd(start),
    formatDateYmd(end)
  );

  return NextResponse.json({
    period,
    startDate: formatDateYmd(start),
    endDate: formatDateYmd(end),
    ...data,
  });
}
