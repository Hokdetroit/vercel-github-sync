/**
 * Hidden review page that renders every shared component with placeholder
 * "SLOT" text. Served at /_components via the splat route. Noindex and
 * excluded from the sitemap (it is not in the route registry).
 */
import { Seo } from "@/components/site/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { FaqBlock, type FaqItem } from "@/components/site/faq-block";
import { LastUpdated } from "@/components/site/last-updated";
import { PageHero } from "@/components/site/page-hero";
import { DefinitionParagraph } from "@/components/site/content-blocks";
import { QuestionSection } from "@/components/site/content-blocks";
import { StepsList } from "@/components/site/content-blocks";
import { SpecTable } from "@/components/site/content-blocks";
import { LimitsSection } from "@/components/site/content-blocks";
import { RelatedPages } from "@/components/site/related-pages";
import { DemoButton } from "@/components/site/demo-button";
import { CtaBand } from "@/components/site/cta-band";
import { PricingCards } from "@/components/site/pricing-cards";
import { ExampleScreenshot } from "@/components/site/example-screenshot";

const SLOT_FAQ: FaqItem[] = [
  { q: "SLOT question one?", a: "SLOT answer one." },
  { q: "SLOT question two?", a: "SLOT answer two." },
];

export function ComponentsReview() {
  return (
    <main id="main" className="font-sans" style={{ background: "#fff" }}>
      <Seo
        routeId="home"
        title="Component review | Studio Escrow"
        description="Internal component review page. Not indexed."
      />
      <meta name="robots" content="noindex, nofollow" />

      <PageHero
        routeId="home"
        eyebrow="Internal"
        title="Shared component review"
        definition="SLOT definition paragraph — 40 to 60 words describing what this page is, who it is for, and the key benefit it provides when rendered."
        lane="general"
      />

      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">DefinitionParagraph</h2>
          <DefinitionParagraph>
            SLOT definition paragraph. This is the 40 to 60 word block placed directly under the H1
            that makes sense if quoted alone.
          </DefinitionParagraph>
        </div>
      </section>

      <QuestionSection
        id="slot-question"
        question="SLOT question heading?"
        answer="SLOT one-sentence direct answer to the question above."
      >
        <div className="ma3IoW_container">
          <p className="ma3IoW_bodyM ma3IoW_grey">SLOT detail paragraph expanding on the answer.</p>
        </div>
      </QuestionSection>

      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">StepsList</h2>
          <StepsList
            steps={[
              { title: "SLOT step one", body: "SLOT step one description." },
              { title: "SLOT step two", body: "SLOT step two description." },
              { title: "SLOT step three", body: "SLOT step three description." },
            ]}
          />
        </div>
      </section>

      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">SpecTable</h2>
          <SpecTable
            caption="SLOT spec table"
            headers={["SLOT column A", "SLOT column B", "SLOT column C"]}
            rows={[
              ["SLOT row 1 A", "SLOT row 1 B", "SLOT row 1 C"],
              ["SLOT row 2 A", "SLOT row 2 B", "SLOT row 2 C"],
            ]}
          />
        </div>
      </section>

      <LimitsSection
        items={[
          "SLOT limit one — what this feature does not do.",
          "SLOT limit two — stated confidently and honestly.",
        ]}
      />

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

      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">DemoButton</h2>
          <DemoButton lane="medical" from="home" />
        </div>
      </section>

      <FaqBlock items={SLOT_FAQ} />

      <RelatedPages ids={["features", "pricing", "scheduleDemo"]} />

      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">Breadcrumbs</h2>
          <Breadcrumbs routeId="medicalSuite" />
        </div>
      </section>

      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">LastUpdated</h2>
          <LastUpdated date="2026-11-13" />
        </div>
      </section>

      <section style={{ padding: "2rem 0" }}>
        <div className="ma3IoW_container">
          <h2 className="ma3IoW_h2">JsonLd</h2>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "SLOT WebPage",
            }}
          />
          <p className="ma3IoW_bodyM ma3IoW_grey">
            SLOT — JSON-LD renders in the document head as a script tag.
          </p>
        </div>
      </section>

      <CtaBand title="SLOT closing title" strong="SLOT strong" lane="general" from="home" />
    </main>
  );
}
