import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { THEME_COLORS } from "@/config/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: THEME_COLORS.bg,
    theme_color: THEME_COLORS.primary,
    icons: [
      {
        src: "/brand/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
