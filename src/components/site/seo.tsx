import type { ReactNode } from "react";
import { canonicalUrl, routes, type RouteId } from "@/lib/routes";
import { JsonLd } from "./json-ld";

/**
 * Sets title, description, canonical, Open Graph and Twitter meta for a page.
 * Pass the routeId (every page is in the registry) and optional overrides.
 */
export function Seo({
  routeId,
  title,
  description,
  image,
}: {
  routeId: RouteId;
  title?: string;
  description?: string;
  image?: string;
}) {
  const route = routes[routeId];
  const t = title ?? route.title;
  const d = description ?? route.description;
  const url = canonicalUrl(route.path);
  // TanStack head() is the canonical place for meta, but rendering these
  // tags here guarantees they are in the server-rendered HTML on load.
  return (
    <>
      <title>{t}</title>
      <meta name="description" content={d} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t} />
      <meta name="twitter:description" content={d} />
      {image ? (
        <>
          <meta property="og:image" content={image} />
          <meta name="twitter:image" content={image} />
        </>
      ) : null}
    </>
  );
}

export type { ReactNode };
