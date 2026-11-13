import { createFileRoute } from "@tanstack/react-router";
import { liveRoutes, SITE_URL } from "@/lib/routes";

/**
 * sitemap.xml — generated from the registry (live pages only) with real
 * lastmod values. Excludes /_components and any non-live route.
 */
export const Route = createFileRoute("/sitemap.xml")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  serverHandlers: [
    {
      method: "GET",
      handler: () => {
        const urls = liveRoutes
          .filter((r) => r.path !== "/sitemap.xml" && r.path !== "/robots.txt")
          .map(
            (r) =>
              `  <url>\n    <loc>${SITE_URL}${r.path === "/" ? "/" : r.path}</loc>\n    <lastmod>${r.lastModified}</lastmod>\n  </url>`,
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      },
    },
  ],
});
