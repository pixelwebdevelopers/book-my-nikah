import Script from "next/script";
import { db } from "@/lib/db";

const GTM_CONTAINER_ID = "GTM-K5299KZD";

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

  const hasValidGa4 = Boolean(gaId && /^G-[A-Z0-9]+$/i.test(gaId));

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtm-gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
      {hasValidGa4 ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
          </Script>
        </>
      ) : null}
    </>
  );
}
