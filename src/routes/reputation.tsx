import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { ReputationPage } from "@/components/reputation/reputation-page";

export const Route = createFileRoute("/reputation")({
  head: () => {
    const meta = routes["reputation"];
    return {
      meta: [
        {
          title: meta
            ? meta.title
            : "Reputation & Local SEO | Dominate Local Search | Studio Escrow",
        },
        {
          name: "description",
          content: meta
            ? meta.description
            : "Automate 5-star Google reviews, review gating, Yext directory sync across 70+ local directories, and AI auto-posting with Studio Escrow.",
        },
        {
          property: "og:title",
          content: meta
            ? meta.title
            : "Reputation & Local SEO | Dominate Local Search | Studio Escrow",
        },
        {
          property: "og:description",
          content: meta
            ? meta.description
            : "Automate 5-star Google reviews, review gating, Yext directory sync across 70+ local directories, and AI auto-posting with Studio Escrow.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ReputationRouteComponent,
});

function ReputationRouteComponent() {
  return <ReputationPage />;
}
