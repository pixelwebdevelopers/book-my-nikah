"use client";

import { useEffect } from "react";

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: ModelContextTool) => void;
  };
}

export function WebMcpTools() {
  useEffect(() => {
    const nav = navigator as NavigatorWithModelContext;
    const registerTool = nav.modelContext?.registerTool;
    if (typeof registerTool !== "function") return;

    try {
      registerTool({
        name: "search_nikah_khwans",
        description:
          "Navigate to verified Nikah Khawans or Family Law Advocates in Pakistan filtered by city and service type.",
        inputSchema: {
          type: "object",
          properties: {
            city: {
              type: "string",
              enum: [
                "Lahore",
                "Karachi",
                "Islamabad",
                "Rawalpindi",
                "Faisalabad",
                "Multan",
              ],
            },
            serviceType: {
              type: "string",
              enum: ["TRADITIONAL_NIKAH", "ONLINE_NIKAH", "COURT_MARRIAGE"],
            },
          },
        },
        execute: async (input) => {
          const city =
            typeof input.city === "string"
              ? input.city.trim().toLowerCase()
              : "";
          const svc =
            typeof input.serviceType === "string" ? input.serviceType : "";

          if (svc === "ONLINE_NIKAH") {
            return { url: "/online-nikah" };
          }
          if (svc === "TRADITIONAL_NIKAH") {
            return {
              url: city ? `/traditional-nikah/${city}` : "/traditional-nikah",
            };
          }
          if (svc === "COURT_MARRIAGE") {
            return { url: city ? `/court-marriage/${city}` : "/court-marriage" };
          }
          return { url: city ? `/${city}` : "/nikah-khawans" };
        },
      });

      registerTool({
        name: "submit_support_inquiry",
        description:
          "Submit a support or Nikah booking inquiry to BookMyNikah.",
        inputSchema: {
          type: "object",
          required: ["name", "email", "message"],
          properties: {
            name: { type: "string" },
            email: { type: "string" },
            phone: { type: "string" },
            subject: { type: "string" },
            message: { type: "string" },
          },
        },
        execute: async (input) => {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(input),
          });
          return res.json();
        },
      });
    } catch {
      // Ignore if browser modelContext throws on duplicate registration
    }
  }, []);

  return null;
}
