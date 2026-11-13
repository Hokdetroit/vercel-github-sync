import { createFileRoute } from "@tanstack/react-router";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Studio Escrow homepage.
 *
 * The homepage is a 1:1 clone of the original Webflow export
 * (public/index-clone.html). To keep every animation (GSAP, Lenis,
 * ScrollTrigger, hero video, how-it-works canvas) running exactly as on
 * the source site AND make the content crawlable, the clone HTML is
 * served directly as the real document at `/` — not inside an iframe.
 *
 * The H1, all visible copy, and the pricing cards are in the HTML markup
 * itself (not injected by JavaScript after load), so crawlers and text
 * readers see the full page in the initial response.
 *
 * `/index-clone` is redirected to `/` by the catch-all route ($.tsx).
 */
let cachedHtml: string | null = null;

function getHomeHtml(): string {
  if (cachedHtml) return cachedHtml;
  const filePath = resolve(process.cwd(), "public/index-clone.html");
  cachedHtml = readFileSync(filePath, "utf8");
  return cachedHtml;
}

export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: async () => {
        const html = getHomeHtml();
        return new Response(html, {
          status: 200,
          headers: {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "public, max-age=0, must-revalidate",
          },
        });
      },
    },
  },
});
