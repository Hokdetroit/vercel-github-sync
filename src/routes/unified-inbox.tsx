import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { UnifiedInboxContent } from "@/components/unified-inbox/unified-inbox-page";
import { PageSchema } from "@/components/site/page-schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { LastUpdated } from "@/components/site/last-updated";

export const Route = createFileRoute("/unified-inbox")({
  head: () => {
    const meta = routes["unifiedInbox"];
    return {
      meta: [
        { title: meta ? meta.title : "Studio Escrow" },
        { name: "description", content: meta ? meta.description : "" },
        { property: "og:title", content: meta ? meta.title : "Studio Escrow" },
        { property: "og:description", content: meta ? meta.description : "" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PageComponent,
});

function PageComponent() {
  return (
    <>
      <PageSchema routeId="unifiedInbox" />
      <Breadcrumbs routeId="unifiedInbox" />
      <UnifiedInboxContent />
      <LastUpdated date={routes.unifiedInbox.lastModified} />
    </>
  );
}
