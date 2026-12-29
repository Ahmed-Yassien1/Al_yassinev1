import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { RECITER_CATALOG } from "@/lib/reciter-catalog";


interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const BASE_URL = (import.meta.env.VITE_SITE_URL || new URL(request.url).origin).replace(/\/$/, "");
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/quran", changefreq: "weekly", priority: "0.9" },
          { path: "/reciters", changefreq: "weekly", priority: "0.9" },
          ...RECITER_CATALOG.map((reciter) => ({
            path: `/reciters/${reciter.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          { path: "/athkar", changefreq: "weekly", priority: "0.9" },
          { path: "/prayer-times", changefreq: "daily", priority: "0.9" },
          { path: "/zakat", changefreq: "monthly", priority: "0.8" },
          { path: "/hifz", changefreq: "monthly", priority: "0.8" },
          { path: "/app.html", changefreq: "weekly", priority: "0.7" },
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
