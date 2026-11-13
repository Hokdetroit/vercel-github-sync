import { canonicalUrl, routes, type RouteId } from "@/lib/routes";
import { JsonLd } from "./json-ld";

/**
 * Visible breadcrumb nav + matching BreadcrumbList JSON-LD, built from the
 * registry section. Renders Home > [Section] > Page.
 */
export function Breadcrumbs({ routeId }: { routeId: RouteId }) {
  const home = routes.home;
  const page = routes[routeId];
  const showSection = page.section !== "Core";
  const sectionRoute = Object.values(routes).find(
    (r) => r.section === page.section && r.path !== page.path,
  );

  const items = [
    { name: home.name, url: canonicalUrl(home.path) },
    ...(showSection && sectionRoute
      ? [{ name: page.section, url: canonicalUrl(sectionRoute.path) }]
      : []),
    { name: page.name, url: canonicalUrl(page.path) },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="se-breadcrumb">
      <ol>
        <li>
          <a href={home.path}>{home.name}</a>
          <span aria-hidden="true">›</span>
        </li>
        {showSection && sectionRoute ? (
          <li>
            <a href={sectionRoute.path}>{page.section}</a>
            <span aria-hidden="true">›</span>
          </li>
        ) : null}
        <li aria-current="page">{page.name}</li>
      </ol>
      <JsonLd data={jsonLd} />
    </nav>
  );
}
