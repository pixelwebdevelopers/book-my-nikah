/**
 * Centralized TypeScript mirror of BookMyNikah's color palette.
 * Used for metadata (manifest, viewport), dynamic OG images, and JS charts.
 * Keep in sync with `src/styles/palette.css`.
 */
export const THEME_COLORS = {
  bg: "#fbf8f3",
  surface: "#ffffff",
  surfaceWarm: "#f4ece0",
  surfaceSubtle: "#f7f3eb",
  border: "#e5dec9",
  borderStrong: "#d4c5a9",

  primary: "#133a28",
  primaryHover: "#1b4d36",
  primaryDeep: "#0c261a",
  primarySoft: "#e8f0ec",

  accent: "#b68d40",
  accentHover: "#9a7430",
  accentLight: "#dfc48f",
  accentSoft: "#f6efe0",
  accentInk: "#8c6a2b",

  ink: "#1a221e",
  inkSecondary: "#4a5550",
  inkMuted: "#737d78",
  inkOnDark: "#ffffff",
  inkOnDarkMuted: "#c9d6cf",

  whatsapp: "#1f8a4d",
  rating: "#e6a82e",
} as const;
