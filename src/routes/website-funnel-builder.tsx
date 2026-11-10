import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { FunnelBuilderPage } from "@/components/funnel-builder/funnel-builder-page";

export const Route = createFileRoute("/website-funnel-builder")({
  head: () => {
    const meta = routes["websiteFunnelBuilder"];
    return {
      meta: [
        {
          title: meta
            ? meta.title
            : "Website & Lead Funnel Builder | Build Sites in CRM | Studio Escrow",
        },
        {
          name: "description",
          content: meta
            ? meta.description
            : "Build custom high-converting websites and lead funnels directly in your CRM using Claude Code integration, order bumps, upsells, and instant pipeline sync.",
        },
        {
          property: "og:title",
          content: meta
            ? meta.title
            : "Website & Lead Funnel Builder | Build Sites in CRM | Studio Escrow",
        },
        {
          property: "og:description",
          content: meta
            ? meta.description
            : "Build custom high-converting websites and lead funnels directly in your CRM using Claude Code integration, order bumps, upsells, and instant pipeline sync.",
        },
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
