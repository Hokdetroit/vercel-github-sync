import type { ReactNode } from "react";

/**
 * Server-rendered JSON-LD. Renders one <script type="application/ld+json"> per
 * object so multiple graphs (WebPage, BreadcrumbList, FAQPage, …) can be passed
 * together. Every value must also appear visibly on the same page.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}

export type { ReactNode };
