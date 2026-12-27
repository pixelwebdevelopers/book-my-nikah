import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { THEME_COLORS } from "@/config/theme";

export const alt = siteConfig.name;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const iconBuffer = await readFile(
    path.join(process.cwd(), "public", "brand", "icon.png")
  );
  const iconDataUrl = `data:image/png;base64,${iconBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `radial-gradient(circle at center, ${THEME_COLORS.primary} 0%, ${THEME_COLORS.primaryDeep} 100%)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={iconDataUrl}
          alt={siteConfig.name}
          width={360}
          height={360}
          style={{
            objectFit: "contain",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
