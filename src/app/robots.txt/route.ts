import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /dashboard/",
    "Disallow: /_next/",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /dashboard/",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /dashboard/",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /dashboard/",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /dashboard/",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /dashboard/",
    "",
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
    `Host: ${siteConfig.url}`,
    "",
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
