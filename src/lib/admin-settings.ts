import { db } from "@/lib/db";

export const SHOW_CALL_STATS_SETTING_KEY = "show_call_stats_in_admin";

export interface AdminFeatureSettings {
  showCallStatsInAdmin: boolean;
}

/**
 * Reads admin feature toggles from `SiteSetting`.
 * `showCallStatsInAdmin` defaults to `false` until explicitly enabled.
 */
export async function getAdminFeatureSettings(): Promise<AdminFeatureSettings> {
  const row = await db.siteSetting.findUnique({
    where: { key: SHOW_CALL_STATS_SETTING_KEY },
  });
  return {
    showCallStatsInAdmin: row?.value === "true",
  };
}
