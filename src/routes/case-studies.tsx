import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/lib/routes";
import { CaseStudiesPage } from "@/components/case-studies/case-studies-page";

export const Route = createFileRoute("/case-studies")({
  head: () => {
    const meta = routes["caseStudies"];
    return {
      meta: [
        { title: "Case Studies | Studio Escrow Health" },
        {
          name: "description",
          content:
            "Real-world outcomes from healthcare practices running on Studio Escrow Health — telehealth, med spa, dental, and wellness teams that cut acquisition costs, accelerated response times, and lifted revenue with AI automation.",
        },
        { name: "robots", content: "noindex, follow" },
        { property: "og:title", content: "Case Studies | Studio Escrow Health" },
        {
          property: "og:description",
          content:
            "How healthcare, med spa, dental, and wellness practices consolidated their stack onto Studio Escrow Health and transformed pipeline, response times, and revenue.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudiesPage,
});
