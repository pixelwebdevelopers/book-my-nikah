import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export async function GET() {
  return NextResponse.json(
    {
      name: siteConfig.name,
      version: "1.0.0",
      description:
        "BookMyNikah — Registered Nikah Khawan, Online Nikah, and Court Marriage services in Pakistan with Union Council and NADRA registration.",
      url: siteConfig.url,
      endpoint: `${siteConfig.url}/api/markdown`,
      capabilities: {
        tools: [
          {
            name: "search_nikah_khwans",
            description:
              "Find verified Nikah Khawans and marriage registrars in Pakistan by city (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan) and service (Traditional Nikah, Online Nikah, Court Marriage).",
          },
          {
            name: "get_city_nikah_guide",
            description:
              "Retrieve local Union Council / Cantonment Board marriage registration rules, neighborhoods covered, and FAQs for a Pakistani city.",
          },
          {
            name: "submit_support_inquiry",
            description:
              "Submit a support or Nikah booking inquiry to BookMyNikah.",
          },
        ],
        resources: [
          {
            uri: `${siteConfig.url}/llms.txt`,
            name: "llms.txt",
            mimeType: "text/plain",
          },
          {
            uri: `${siteConfig.url}/sitemap.xml`,
            name: "sitemap.xml",
            mimeType: "application/xml",
          },
        ],
      },
    },
    {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
}
