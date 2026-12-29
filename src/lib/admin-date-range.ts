export interface AdminDateRangeResult {
  period: string;
  days?: number;
  seedDates?: string[];
  filter?: {
    gte?: Date;
    lte?: Date;
  };
}

/**
 * Parses `period` (`today`, `yesterday`, `7d`, `30d`, `90d`, `all`) or
 * `from`/`to` query parameters into a Prisma-compatible UTC date filter.
 */
export function parseAdminDateRange(
  searchParams: URLSearchParams
): AdminDateRangeResult {
  const period = searchParams.get("period") || "30d";
  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");

  if (fromParam || toParam) {
    const gte = fromParam ? new Date(`${fromParam}T00:00:00.000Z`) : undefined;
    const lte = toParam ? new Date(`${toParam}T23:59:59.999Z`) : undefined;
    return {
      period: "custom",
      filter: {
        gte: gte && !Number.isNaN(gte.getTime()) ? gte : undefined,
        lte: lte && !Number.isNaN(lte.getTime()) ? lte : undefined,
      },
    };
  }

  const now = new Date();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const d = now.getUTCDate();

  if (period === "today") {
    const gte = new Date(Date.UTC(y, m, d, 0, 0, 0, 0));
    const lte = new Date(Date.UTC(y, m, d, 23, 59, 59, 999));
    return {
      period: "today",
      days: 1,
      seedDates: [gte.toISOString().slice(0, 10)],
      filter: { gte, lte },
    };
  }

  if (period === "yesterday") {
    const gte = new Date(Date.UTC(y, m, d - 1, 0, 0, 0, 0));
    const lte = new Date(Date.UTC(y, m, d - 1, 23, 59, 59, 999));
    return {
      period: "yesterday",
      days: 1,
      seedDates: [gte.toISOString().slice(0, 10)],
      filter: { gte, lte },
    };
  }

  if (period === "7d" || period === "30d" || period === "90d") {
    const days = period === "7d" ? 7 : period === "90d" ? 90 : 30;
    const seedDates =
      days <= 30
        ? Array.from({ length: days }, (_, idx) => {
            const offset = days - 1 - idx;
            return new Date(Date.now() - offset * 24 * 60 * 60 * 1000)
              .toISOString()
              .slice(0, 10);
          })
        : undefined;
    return {
      period,
      days,
      seedDates,
      filter: { gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000) },
    };
  }

  return { period: "all", filter: undefined };
}
