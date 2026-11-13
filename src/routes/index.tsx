import { createFileRoute, redirect } from "@tanstack/react-router";
import { MirroredPage } from "@/components/site/mirrored-page";
import { routes } from "@/lib/routes";
import { PLANS } from "@/lib/site-config";

/**
 * Studio Escrow homepage.
 *
 * The homepage content lives at /index-clone.html (a 1:1 clone of the original
 * Webflow export) and is loaded in a full-viewport iframe so every <script>
 * (GSAP, Lenis, ScrollTrigger, video lifecycle, inline animations) runs exactly
 * as on the source site.
 *
 * Because iframes hide their contents from text readers and crawlers, the H1,
 * body copy and prices are also rendered in the server-rendered HTML behind the
 * iframe (visually hidden but crawlable) so the initial HTML is complete.
 */
export const Route = createFileRoute("/")({
  head: () => {
    const meta = routes.home;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Home,
});

function Home() {
  return (
    <>
      <MirroredPage
        src="/index-clone.html"
        title={routes.home.title}
      />
      {/* Server-rendered, crawlable content behind the iframe. Visually hidden
          from sighted users but present in the initial HTML for text readers
          and crawlers. */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        <h1>Studio Escrow — All-in-One CRM, AI & Business Automation</h1>
        <p>
          Run your CRM, marketing, sales, communications, workflows, and AI in one connected
          platform. The Business plan is {PLANS.business.label}. The Medical Suite is{" "}
          {PLANS.medical.label}. The Custom Pricing Package has no public price and is built by
          consultation.
        </p>
        <p>
          Studio Escrow is the all-in-one CRM, patient engagement, marketing and custom clinical
          charting platform for healthcare practices, with a full Workforce suite for running the
          team. HIPAA-ready with a signed Business Associate Agreement.
        </p>
      </div>
    </>
  );
}