import { importPKCS8, SignJWT } from "jose";

const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPES = [
  "https://www.googleapis.com/auth/webmasters.readonly",
  "https://www.googleapis.com/auth/analytics.readonly",
].join(" ");

interface GoogleCredentials {
  oauthClientId: string;
  oauthClientSecret: string;
  oauthRefreshToken: string;
  clientEmail: string;
  privateKey: string;
  gscSiteUrl: string;
  ga4PropertyId: string;
}

export function getGoogleConfig(): GoogleCredentials {
  return {
    oauthClientId: (process.env.GOOGLE_OAUTH_CLIENT_ID || "").trim(),
    oauthClientSecret: (process.env.GOOGLE_OAUTH_CLIENT_SECRET || "").trim(),
    oauthRefreshToken: (process.env.GOOGLE_OAUTH_REFRESH_TOKEN || "").trim(),
    clientEmail: (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || "").trim(),
    privateKey: (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || "")
      .replace(/\\n/g, "\n")
      .trim(),
    gscSiteUrl: (process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL || "").trim(),
    ga4PropertyId: (process.env.GA4_PROPERTY_ID || "")
      .replace(/^properties\//, "")
      .trim(),
  };
}

async function getGoogleAccessToken(cfg: GoogleCredentials): Promise<string> {
  let body: URLSearchParams;

  if (cfg.oauthClientId && cfg.oauthClientSecret && cfg.oauthRefreshToken) {
    body = new URLSearchParams({
      grant_type: "refresh_token",
      client_id: cfg.oauthClientId,
      client_secret: cfg.oauthClientSecret,
      refresh_token: cfg.oauthRefreshToken,
    });
  } else {
    const key = await importPKCS8(cfg.privateKey, "RS256");
    const now = Math.floor(Date.now() / 1000);

    const assertion = await new SignJWT({ scope: SCOPES })
      .setProtectedHeader({ alg: "RS256", typ: "JWT" })
      .setIssuer(cfg.clientEmail)
      .setSubject(cfg.clientEmail)
      .setAudience(GOOGLE_TOKEN_URL)
      .setIssuedAt(now)
      .setExpirationTime(now + 3600)
      .sign(key);

    body = new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    });
  }

  const res = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google OAuth token error (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) {
    throw new Error("Google OAuth response missing access_token");
  }
  return json.access_token;
}

export interface GscRow {
  keys: string[];
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscInsights {
  configured: boolean;
  siteUrl?: string;
  error?: string;
  summary: {
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  };
  daily: Array<{
    date: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  }>;
  queries: Array<{
    query: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  }>;
  pages: Array<{
    page: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  }>;
  countries: Array<{
    country: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  }>;
  devices: Array<{
    device: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  }>;
}

export interface Ga4Insights {
  configured: boolean;
  propertyId?: string;
  error?: string;
  summary: {
    activeUsers: number;
    sessions: number;
    screenPageViews: number;
    avgSessionDurationSeconds: number;
    bounceRate: number;
  };
  countries: Array<{
    country: string;
    activeUsers: number;
    sessions: number;
    screenPageViews: number;
  }>;
  cities: Array<{
    city: string;
    country: string;
    activeUsers: number;
    sessions: number;
    screenPageViews: number;
  }>;
  channels: Array<{
    channel: string;
    sessions: number;
    activeUsers: number;
  }>;
  landingPages: Array<{
    path: string;
    sessions: number;
    activeUsers: number;
    screenPageViews: number;
  }>;
}

async function queryGsc(
  token: string,
  siteUrl: string,
  body: Record<string, unknown>
): Promise<GscRow[]> {
  const encodedSite = encodeURIComponent(siteUrl);
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GSC API error (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as { rows?: GscRow[] };
  return json.rows ?? [];
}

async function queryGa4(
  token: string,
  propertyId: string,
  body: Record<string, unknown>
): Promise<
  Array<{
    dimensionValues?: Array<{ value?: string }>;
    metricValues?: Array<{ value?: string }>;
  }>
> {
  const endpoint = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GA4 API error (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as {
    rows?: Array<{
      dimensionValues?: Array<{ value?: string }>;
      metricValues?: Array<{ value?: string }>;
    }>;
  };
  return json.rows ?? [];
}

/**
 * Lightweight GA4 summary fetch used by `/api/admin/stats` so the admin
 * dashboard can display bot-filtered Unique Visitors (`activeUsers`) and
 * Page Views (`screenPageViews`) when GA4 is configured.
 */
export async function fetchGa4VisitorSummary(
  startDate: string,
  endDate: string
): Promise<{ activeUsers: number; screenPageViews: number } | null> {
  const cfg = getGoogleConfig();
  const hasOAuth = Boolean(
    cfg.oauthClientId && cfg.oauthClientSecret && cfg.oauthRefreshToken
  );
  const hasServiceAccount = Boolean(cfg.clientEmail && cfg.privateKey);
  if ((!hasOAuth && !hasServiceAccount) || !cfg.ga4PropertyId) {
    return null;
  }

  try {
    const token = await getGoogleAccessToken(cfg);
    const rows = await queryGa4(token, cfg.ga4PropertyId, {
      dateRanges: [{ startDate, endDate }],
      metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }],
    });
    const vals = rows[0]?.metricValues ?? [];
    return {
      activeUsers: Number(vals[0]?.value || 0) || 0,
      screenPageViews: Number(vals[1]?.value || 0) || 0,
    };
  } catch {
    return null;
  }
}

export async function fetchGoogleInsights(
  startDate: string,
  endDate: string
): Promise<{ gsc: GscInsights; ga4: Ga4Insights }> {
  const cfg = getGoogleConfig();
  const hasOAuth = Boolean(
    cfg.oauthClientId && cfg.oauthClientSecret && cfg.oauthRefreshToken
  );
  const hasServiceAccount = Boolean(cfg.clientEmail && cfg.privateKey);
  const hasAuth = hasOAuth || hasServiceAccount;
  const gscConfigured = hasAuth && Boolean(cfg.gscSiteUrl);
  const ga4Configured = hasAuth && Boolean(cfg.ga4PropertyId);

  const emptyGsc: GscInsights = {
    configured: gscConfigured,
    siteUrl: cfg.gscSiteUrl || undefined,
    summary: { clicks: 0, impressions: 0, ctr: 0, position: 0 },
    daily: [],
    queries: [],
    pages: [],
    countries: [],
    devices: [],
  };

  const emptyGa4: Ga4Insights = {
    configured: ga4Configured,
    propertyId: cfg.ga4PropertyId || undefined,
    summary: {
      activeUsers: 0,
      sessions: 0,
      screenPageViews: 0,
      avgSessionDurationSeconds: 0,
      bounceRate: 0,
    },
    countries: [],
    cities: [],
    channels: [],
    landingPages: [],
  };

  if (!hasAuth) {
    return { gsc: emptyGsc, ga4: emptyGa4 };
  }

  let token = "";
  try {
    token = await getGoogleAccessToken(cfg);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to authenticate";
    if (gscConfigured) emptyGsc.error = msg;
    if (ga4Configured) emptyGa4.error = msg;
    return { gsc: emptyGsc, ga4: emptyGa4 };
  }

  const [gscResult, ga4Result] = await Promise.all([
    gscConfigured
      ? (async (): Promise<GscInsights> => {
          try {
            const [dailyRows, queryRows, pageRows, countryRows, deviceRows] =
              await Promise.all([
                queryGsc(token, cfg.gscSiteUrl, {
                  startDate,
                  endDate,
                  dimensions: ["date"],
                  rowLimit: 90,
                }),
                queryGsc(token, cfg.gscSiteUrl, {
                  startDate,
                  endDate,
                  dimensions: ["query"],
                  rowLimit: 25,
                }),
                queryGsc(token, cfg.gscSiteUrl, {
                  startDate,
                  endDate,
                  dimensions: ["page"],
                  rowLimit: 20,
                }),
                queryGsc(token, cfg.gscSiteUrl, {
                  startDate,
                  endDate,
                  dimensions: ["country"],
                  rowLimit: 15,
                }),
                queryGsc(token, cfg.gscSiteUrl, {
                  startDate,
                  endDate,
                  dimensions: ["device"],
                  rowLimit: 5,
                }),
              ]);

            const totalClicks = dailyRows.reduce((s, r) => s + r.clicks, 0);
            const totalImpressions = dailyRows.reduce(
              (s, r) => s + r.impressions,
              0
            );
            const avgCtr =
              totalImpressions > 0 ? totalClicks / totalImpressions : 0;
            const weightedPos =
              totalImpressions > 0
                ? dailyRows.reduce(
                    (s, r) => s + r.position * r.impressions,
                    0
                  ) / totalImpressions
                : 0;

            return {
              configured: true,
              siteUrl: cfg.gscSiteUrl,
              summary: {
                clicks: totalClicks,
                impressions: totalImpressions,
                ctr: avgCtr,
                position: weightedPos,
              },
              daily: dailyRows.map((r) => ({
                date: r.keys[0] || "",
                clicks: r.clicks,
                impressions: r.impressions,
                ctr: r.ctr,
                position: r.position,
              })),
              queries: queryRows.map((r) => ({
                query: r.keys[0] || "",
                clicks: r.clicks,
                impressions: r.impressions,
                ctr: r.ctr,
                position: r.position,
              })),
              pages: pageRows.map((r) => ({
                page: r.keys[0] || "",
                clicks: r.clicks,
                impressions: r.impressions,
                ctr: r.ctr,
                position: r.position,
              })),
              countries: countryRows.map((r) => ({
                country: (r.keys[0] || "").toUpperCase(),
                clicks: r.clicks,
                impressions: r.impressions,
                ctr: r.ctr,
                position: r.position,
              })),
              devices: deviceRows.map((r) => ({
                device: r.keys[0] || "",
                clicks: r.clicks,
                impressions: r.impressions,
                ctr: r.ctr,
                position: r.position,
              })),
            };
          } catch (err) {
            return {
              ...emptyGsc,
              error:
                err instanceof Error ? err.message : "Failed to fetch GSC data",
            };
          }
        })()
      : Promise.resolve(emptyGsc),

    ga4Configured
      ? (async (): Promise<Ga4Insights> => {
          try {
            const dateRanges = [{ startDate, endDate }];
            const [
              summaryRows,
              countryRows,
              cityRows,
              channelRows,
              landingRows,
            ] = await Promise.all([
              queryGa4(token, cfg.ga4PropertyId, {
                dateRanges,
                metrics: [
                  { name: "activeUsers" },
                  { name: "sessions" },
                  { name: "screenPageViews" },
                  { name: "averageSessionDuration" },
                  { name: "bounceRate" },
                ],
              }),
              queryGa4(token, cfg.ga4PropertyId, {
                dateRanges,
                dimensions: [{ name: "country" }],
                metrics: [
                  { name: "activeUsers" },
                  { name: "sessions" },
                  { name: "screenPageViews" },
                ],
                orderBys: [
                  { metric: { metricName: "activeUsers" }, desc: true },
                ],
                limit: 15,
              }),
              queryGa4(token, cfg.ga4PropertyId, {
                dateRanges,
                dimensions: [{ name: "city" }, { name: "country" }],
                metrics: [
                  { name: "activeUsers" },
                  { name: "sessions" },
                  { name: "screenPageViews" },
                ],
                orderBys: [
                  { metric: { metricName: "activeUsers" }, desc: true },
                ],
                limit: 25,
              }),
              queryGa4(token, cfg.ga4PropertyId, {
                dateRanges,
                dimensions: [{ name: "sessionDefaultChannelGroup" }],
                metrics: [{ name: "sessions" }, { name: "activeUsers" }],
                orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
                limit: 10,
              }),
              queryGa4(token, cfg.ga4PropertyId, {
                dateRanges,
                dimensions: [{ name: "landingPagePlusQueryString" }],
                metrics: [
                  { name: "sessions" },
                  { name: "activeUsers" },
                  { name: "screenPageViews" },
                ],
                orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
                limit: 15,
              }),
            ]);

            const sRow = summaryRows[0]?.metricValues ?? [];
            const num = (v?: string) => Number(v || 0);

            return {
              configured: true,
              propertyId: cfg.ga4PropertyId,
              summary: {
                activeUsers: num(sRow[0]?.value),
                sessions: num(sRow[1]?.value),
                screenPageViews: num(sRow[2]?.value),
                avgSessionDurationSeconds: num(sRow[3]?.value),
                bounceRate: num(sRow[4]?.value),
              },
              countries: countryRows.map((r) => ({
                country: r.dimensionValues?.[0]?.value || "(not set)",
                activeUsers: num(r.metricValues?.[0]?.value),
                sessions: num(r.metricValues?.[1]?.value),
                screenPageViews: num(r.metricValues?.[2]?.value),
              })),
              cities: cityRows.map((r) => ({
                city: r.dimensionValues?.[0]?.value || "(not set)",
                country: r.dimensionValues?.[1]?.value || "",
                activeUsers: num(r.metricValues?.[0]?.value),
                sessions: num(r.metricValues?.[1]?.value),
                screenPageViews: num(r.metricValues?.[2]?.value),
              })),
              channels: channelRows.map((r) => ({
                channel: r.dimensionValues?.[0]?.value || "Other",
                sessions: num(r.metricValues?.[0]?.value),
                activeUsers: num(r.metricValues?.[1]?.value),
              })),
              landingPages: landingRows.map((r) => ({
                path: r.dimensionValues?.[0]?.value || "/",
                sessions: num(r.metricValues?.[0]?.value),
                activeUsers: num(r.metricValues?.[1]?.value),
                screenPageViews: num(r.metricValues?.[2]?.value),
              })),
            };
          } catch (err) {
            return {
              ...emptyGa4,
              error:
                err instanceof Error ? err.message : "Failed to fetch GA4 data",
            };
          }
        })()
      : Promise.resolve(emptyGa4),
  ]);

  return { gsc: gscResult, ga4: ga4Result };
}
