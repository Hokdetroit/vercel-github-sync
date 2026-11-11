import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { FunnelBuilderPage } from "@/components/funnel-builder/funnel-builder-page";

const FALLBACK_TITLE = "Website & Lead Funnel Builder | Build Sites in CRM | Studio Escrow";
const FALLBACK_DESC =
  "Build custom high-converting websites and lead funnels directly in your CRM using Claude Code integration, order bumps, upsells, and instant pipeline sync.";

export const Route = createFileRoute("/website-funnel-builder")({
  head: () => {
    const meta = (routes as Record<string, { title: string; description: string } | undefined>)
      .websiteFunnelBuilder;
    return {
      meta: [
        { title: meta ? meta.title : FALLBACK_TITLE },
        { name: "description", content: meta ? meta.description : FALLBACK_DESC },
        { property: "og:title", content: meta ? meta.title : FALLBACK_TITLE },
        { property: "og:description", content: meta ? meta.description : FALLBACK_DESC },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: FunnelBuilderRouteComponent,
});

function FunnelBuilderRouteComponent() {
  return <FunnelBuilderPage />;
}
