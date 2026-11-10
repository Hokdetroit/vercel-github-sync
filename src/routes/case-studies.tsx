import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { CaseStudiesPage } from "@/components/case-studies/case-studies-page";

export const Route = createFileRoute("/case-studies")({
  head: () => {
    const meta = routes["caseStudies"];
    return {
      meta: [
        { title: "Case Studies | Studio Escrow" },
        {
          name: "description",
          content:
            "Real-world outcomes from businesses running on Studio Escrow — telehealth, mortgage, dental, and home services teams that cut acquisition costs, accelerated response times, and lifted revenue with AI automation.",
        },
        { property: "og:title", content: "Case Studies | Studio Escrow" },
        {
          property: "og:description",
          content:
            "How healthcare, mortgage, dental, and home services businesses consolidated their stack onto Studio Escrow and transformed pipeline, response times, and revenue.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudiesPage,
});
