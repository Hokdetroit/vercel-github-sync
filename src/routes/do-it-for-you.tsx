import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { DoItForYouContent } from "@/components/dify/dify-page";

export const Route = createFileRoute("/do-it-for-you")({
  head: () => {
    const meta = routes["doItForYou"];
    return {
      meta: [
        { title: meta ? meta.title : "Studio Escrow Health" },
        { name: "description", content: meta ? meta.description : "" },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: meta ? meta.title : "Studio Escrow Health" },
        { property: "og:description", content: meta ? meta.description : "" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PageComponent,
});

function PageComponent() {
  return <DoItForYouContent />;
}
