import { routes, canonicalUrl, type RouteId } from "@/lib/routes";
import {
  siteGraph,
  webPageNode,
  faqPageNode,
  breadcrumbListNode,
  medicalServiceNode,
} from "@/lib/site-graph";
import { JsonLd } from "./json-ld";

/**
 * Renders the shared site graph (Organization, WebSite, SoftwareApplication)
 * plus the per-page nodes (WebPage, BreadcrumbList, FAQPage, Service) into the
 * server-rendered HTML. Everything is read from the route registry + site config.
 *
 * Pass `faqs` only when the page has a visible FAQ; the same array feeds the
 * visible FaqBlock so the two can never drift.
 */
export function PageSchema({
  routeId,
  faqs,
  medicalService = false,
  pageType,
}: {
  routeId: RouteId;
  faqs?: { q: string; a: string }[];
  medicalService?: boolean;
  pageType?: string;
}) {
  const route = routes[routeId];
  const nodes: object[] = [...siteGraph()];

  // WebPage (or AboutPage / ContactPage / FAQPage)
  nodes.push(
    webPageNode({
      path: route.path,
      name: route.name,
      description: route.description,
      dateModified: route.lastModified,
      type: pageType,
    }),
  );

  // BreadcrumbList matching the visible breadcrumb (built from the registry section)
  const home = routes.home;
  const showSection = route.section !== "Core";
  const sectionRoute = Object.values(routes).find(
    (r) => r.section === route.section && r.path !== route.path,
  );
  const trail = [
    { name: home.name, url: canonicalUrl(home.path) },
    ...(showSection && sectionRoute
      ? [{ name: route.section, url: canonicalUrl(sectionRoute.path) }]
      : []),
    { name: route.name, url: canonicalUrl(route.path) },
  ];
  nodes.push(breadcrumbListNode(trail));

  // Service node on /medical-suite
  if (medicalService) {
    nodes.push(medicalServiceNode(route.lastModified));
  }

  // FAQPage only when there is a visible FAQ
  if (faqs && faqs.length > 0) {
    nodes.push(faqPageNode(faqs));
  }

  return <JsonLd data={nodes} />;
}
