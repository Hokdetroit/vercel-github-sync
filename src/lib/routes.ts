/**
 * Single source of truth for every route — built and planned.
 *
 * Header (mega menu), footer, breadcrumbs, sitemap, canonical tags, the 404
 * page, link rewriting and QA all read from here. Planned pages never appear
 * in menus or the sitemap.
 *
 * The registry data lives in route-registry-a.ts and route-registry-b.ts;
 * this module is the accessor layer that combines them and re-exports the
 * existing API so existing imports keep working.
 */
import { SITE_URL as CONFIG_URL } from "./site-config";
import { routeRegistryPartA, type SiteRoute } from "./route-registry-a";
import { routeRegistryPartB } from "./route-registry-b";

export type { SiteRoute, RouteStatus, Section } from "./route-registry-a";

export const SITE_URL = CONFIG_URL;

/** Version both assets together to prevent stale styles from mismatching the menu markup. */
const MEGA_MENU_VERSION = "10";
export const MEGA_MENU_SRC = `/assets/mega-menu/mega-menu.js?v=${MEGA_MENU_VERSION}`;
export const MEGA_MENU_CSS = `/assets/mega-menu/mega-menu.css?v=${MEGA_MENU_VERSION}`;
export const SITE_NAME = "Studio Escrow";

export const INDEXING_ENABLED = import.meta.env.VITE_INDEXING_ENABLED === "true";

export const routes = { ...routeRegistryPartA, ...routeRegistryPartB } as const satisfies Record<
  string,
  SiteRoute
>;

export type RouteId = keyof typeof routes;

export const allRoutes: SiteRoute[] = Object.values(routes);
export const liveRoutes: SiteRoute[] = allRoutes.filter((r) => r.status === "live");
export const plannedRoutes: SiteRoute[] = allRoutes.filter((r) => r.status === "planned");
export const livePaths: string[] = liveRoutes.map((r) => r.path);

export const href = (id: RouteId): string => routes[id].path;

export const canonicalUrl = (path: string): string =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

/** Pages that are not built yet resolve to the same path on the live site. */
export const resolvePath = (path: string): string =>
  livePaths.includes(path) ? path : `${SITE_URL}${path}`;

export const footerLinks: { id: RouteId; label: string }[] = [
  { id: "features", label: "Features" },
  { id: "integrations", label: "Integrations" },
  { id: "pricing", label: "Pricing" },
  { id: "doItForYou", label: "Do It For You" },
  { id: "caseStudies", label: "Case Studies" },
  { id: "faq", label: "FAQ" },
  { id: "knowledgeBase", label: "Knowledge Base" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
  { id: "complianceSecurity", label: "Compliance and Security" },
  { id: "privacy", label: "Privacy" },
  { id: "terms", label: "Terms" },
];

/** Fallback nav shown inside <noscript> before the mega menu script mounts. */
export const noscriptNavLinks: RouteId[] = [
  "home",
  "medicalSuite",
  "features",
  "aiAgents",
  "pricing",
  "resources",
];

/** Look up a route by its exact path. */
export function routeByPath(path: string): SiteRoute | undefined {
  return allRoutes.find((r) => r.path === path);
}

export function routeMetadata(id: RouteId) {
  const route = routes[id];
  return {
    title: { absolute: route.title },
    description: route.description,
    alternates: { canonical: canonicalUrl(route.path) },
    openGraph: {
      title: route.title,
      description: route.description,
      url: canonicalUrl(route.path),
    },
  };
}
