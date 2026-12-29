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

  const end = new Date();
  let startDate: string;
  let endDate: string;

  if (period === "today") {
    startDate = formatDateYmd(end);
    endDate = formatDateYmd(end);
  } else if (period === "yesterday") {
    const yesterday = new Date(end.getTime() - 24 * 60 * 60 * 1000);
    startDate = formatDateYmd(yesterday);
    endDate = formatDateYmd(yesterday);
  } else {
    const days = period === "7d" ? 7 : period === "90d" ? 90 : 30;
    const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000);
    startDate = formatDateYmd(start);
    endDate = formatDateYmd(end);
  }

  const data = await fetchGoogleInsights(startDate, endDate);

  return NextResponse.json({
    period,
    startDate,
    endDate,
    ...data,
  });
}
