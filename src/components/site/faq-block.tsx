import { JsonLd } from "./json-ld";
import { canonicalUrl, routes, type RouteId } from "@/lib/routes";

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Renders a visible FAQ AND the matching FAQPage JSON-LD from one data array,
 * so the two can never drift. Collapsed visually (details/summary) but the
 * full text is in the HTML on load.
 */
export function FaqBlock({ items, routeId }: { items: FaqItem[]; routeId: RouteId }) {
  const url = canonicalUrl(routes[routeId].path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section aria-labelledby="faq-title" style={{ padding: "3rem 0" }}>
      <div className="ma3IoW_container">
        <h2 id="faq-title" className="ma3IoW_h2" data-reveal="true">
          Frequently asked questions
        </h2>
        <div className="lP4odW_faqList" data-reveal="true" style={{ marginTop: "1.5rem" }}>
          {items.map((item) => (
            <details key={item.q} className="lP4odW_faqItem">
              <summary>
                <span className="ma3IoW_h5">{item.q}</span>
                <span className="lP4odW_faqIcon" aria-hidden="true" />
              </summary>
              <p className="ma3IoW_bodyM ma3IoW_grey">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={jsonLd} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ url }) }}
      />
    </section>
  );
}
