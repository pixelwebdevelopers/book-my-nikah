import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { THEME_COLORS } from "@/config/theme";

export const alt = siteConfig.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${THEME_COLORS.primaryDeep} 0%, ${THEME_COLORS.primary} 100%)`,
          color: THEME_COLORS.inkOnDark,
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: THEME_COLORS.accentLight,
            marginBottom: 24,
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 28,
            color: THEME_COLORS.inkOnDarkMuted,
            textAlign: "center",
            maxWidth: 880,
            lineHeight: 1.4,
          }}
        >
          {siteConfig.description}
        </div>
      </div>
    ),
    { ...size }
  );
}
