import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "BookMyNikah",
      database: process.env.DATABASE_URL ? "configured" : "missing",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
