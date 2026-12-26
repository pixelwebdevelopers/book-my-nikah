import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { WebMcpTools } from "@/components/seo/WebMcpTools";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";
import { siteConfig } from "@/config/site";
import { THEME_COLORS } from "@/config/theme";
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
  constructMetadata,
} from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.bg },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.primaryDeep },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...constructMetadata(),
  icons: {
    icon: [
      { url: "/brand/icon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/brand/icon.png",
    apple: "/brand/icon.png",
  },
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.language}
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg text-brand-ink">
        <JsonLd data={[buildOrganizationSchema(), buildWebsiteSchema()]} />
        <WebMcpTools />
        <Suspense fallback={null}>
          <GoogleAnalytics />
          <VisitorTracker />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
