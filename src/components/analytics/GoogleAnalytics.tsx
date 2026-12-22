import Script from "next/script";
import { db } from "@/lib/db";

export async function GoogleAnalytics() {
  let gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";

  try {
    const setting = await db.siteSetting.findUnique({
      where: { key: "ga_measurement_id" },
      select: { value: true },
    });
    if (setting?.value) {
      gaId = setting.value.trim();
    }
  } catch {
    // Fallback to env var if DB is unavailable during build/startup
  }

  if (!gaId || !/^G-[A-Z0-9]+$/i.test(gaId)) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
      </Script>
    </>
  );
}
