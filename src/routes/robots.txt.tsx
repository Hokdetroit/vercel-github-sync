import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/routes";

/**
 * robots.txt — allows all major crawlers including AI crawlers, and lists the
 * sitemap URL.
 */
export const Route = createFileRoute("/robots.txt")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  serverHandlers: [
    {
      method: "GET",
      handler: () => {
        const body = `User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot
Allow: /

User-agent: *
Allow: /
Disallow: /_components

Sitemap: ${SITE_URL}/sitemap.xml
`;
        return new Response(body, {
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      },
    },
  ],
});
