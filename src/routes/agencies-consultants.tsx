import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { SuitePage } from "@/components/suites/suite-page";
import { ChurnCalculator } from "@/components/agencies-consultants/churn-calculator";

export const Route = createFileRoute("/agencies-consultants")({
  head: () => {
    const meta = routes.agenciesConsultants;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: AgenciesConsultantsRouteComponent,
});

function AgenciesConsultantsRouteComponent() {
  return <SuitePage kind="agencies" extra={<ChurnCalculator />} />;
}
