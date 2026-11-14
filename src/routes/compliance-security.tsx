import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { PageSchema } from "@/components/site/page-schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { LastUpdated } from "@/components/site/last-updated";

export const Route = createFileRoute("/compliance-security")({
  head: () => {
    const meta = routes["complianceSecurity"];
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

import { CompliancePage } from "@/components/compliance/compliance-page";

function PageComponent() {
  return (
    <>
      <PageSchema routeId="complianceSecurity" />
      <Breadcrumbs routeId="complianceSecurity" />
      <CompliancePage />
      <LastUpdated date={routes.complianceSecurity.lastModified} />
    </>
  );
}
