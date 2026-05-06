import { createFileRoute } from "@tanstack/react-router";
import { TOOLS } from "@/lib/tools";

const SITE = "https://smarttoolshub.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    // @ts-expect-error - server handlers

    handlers: {
      GET: async () => {
        const today = new Date().toISOString().split("T")[0];
        const urls = [
          { loc: `${SITE}/`, priority: "1.0", changefreq: "weekly" },
          { loc: `${SITE}/about`, priority: "0.5", changefreq: "monthly" },
          ...TOOLS.map(t => ({
            loc: `${SITE}/${t.slug}`,
            priority: t.popular ? "0.9" : "0.8",
            changefreq: "weekly",
          })),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
