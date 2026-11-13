import { createFileRoute } from "@tanstack/react-router";
import { Seo } from "@/components/site/seo";
import { PageHero } from "@/components/site/page-hero";
import { DefinitionParagraph, QuestionSection, StepsList, SpecTable, LimitsSection } from "@/components/site/content-blocks";
import { FaqBlock } from "@/components/site/faq-block";
import { RelatedPages } from "@/components/site/related-pages";
import { LastUpdated } from "@/components/site/last-updated";
import { CtaBand } from "@/components/site/cta-band";
import { PricingCards } from "@/components/site/pricing-cards";
import { ExampleScreenshot } from "@/components/site/example-screenshot";
import { JsonLd } from "@/components/site/json-ld";

/**
 * Hidden component gallery at /_components (noindex, excluded from sitemap).
 * Renders every shared component with placeholder text "SLOT" so none of it
 * can publish by accident. For development/QA only.
 */
export const Route = createFileRoute("/_components")({
  head: () => ({
    meta: [
      { title: "Components | Studio Escrow (dev)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ComponentsGallery,
});

function ComponentsGallery() {
  return (
    <div className="ma3IoW_page lP4odW_page" style={{ padding: "0 0 4rem" }}>
      <Seo routeId="features" title="Components | Studio Escrow (dev)" description="Internal component gallery." />
      <PageHero routeId="features" eyebrow="Dev" title="Shared component gallery" definition="SLOT — internal preview of every shared component. This page is noindex and excluded from the sitemap." />
      <DefinitionParagraph>SLOT definition paragraph placeholder.</DefinitionParagraph>
      <QuestionSection id="q" question="SLOT question heading?" answer="SLOT first-sentence answer.">
        <p className="ma3IoW_bodyM">SLOT body content.</p>
      </QuestionSection>
      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">StepsList</h2>
          <StepsList steps={[{ title: "SLOT step", body: "SLOT step body." }]} />
        </div>
      </section>
      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">SpecTable</h2>
          <SpecTable caption="SLOT caption" headers={["SLOT", "SLOT"]} rows={[["SLOT", "SLOT"]]} />
        </div>
      </section>
      <LimitsSection items={["SLOT limit one.", "SLOT limit two."]} />
      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">ExampleScreenshot</h2>
          <ExampleScreenshot />
        </div>
      </section>
      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">PricingCards</h2>
          <PricingCards />
        </div>
      </section>
      <FaqBlock routeId="features" items={[{ q: "SLOT question?", a: "SLOT answer." }]} />
      <RelatedPages ids={["features", "pricing", "medicalSuite"]} />
      <LastUpdated date="2026-11-13" />
      <CtaBand title="SLOT closing" strong="SLOT strong" from="features" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Components (dev)" }} />
    </div>
  );
}
