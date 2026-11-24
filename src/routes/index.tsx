import { createFileRoute } from "@tanstack/react-router";
// Bundle the homepage HTML into the server build at compile time.
// The edge runtime (Cloudflare Workers) has no filesystem, so reading
// public/index-clone.html with node:fs at request time crashed with a 500
// on the published site even though it worked in the dev server.
import homeHtml from "../../public/index-clone.html?raw";

/**
 * Studio Escrow Health homepage.
 *
 * The Webflow-based clone (public/index-clone.html) is served directly as
 * the real document at `/`, keeping all animations and making the H1, copy
 * and prices crawlable in the initial HTML.
 *
 * `/index-clone` is redirected to `/` by the catch-all route ($.tsx).
 */
export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: async () =>
        new Response(homeHtml, {
          status: 200,
          headers: {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "public, max-age=0, must-revalidate",
          },
        }),
    },
  },
});
