import type { ReactNode } from "react";
import { Breadcrumbs } from "./breadcrumbs";
import { DemoButton } from "./demo-button";
import type { RouteId } from "@/lib/routes";

/** Page hero with breadcrumb, eyebrow, H1, definition paragraph and demo CTA. */
export function PageHero({
  routeId,
  eyebrow,
  title,
  definition,
  lane = "general",
  children,
}: {
  routeId: RouteId;
  eyebrow: string;
  title: ReactNode;
  definition?: ReactNode;
  lane?: "medical" | "workforce" | "custom" | "general";
  children?: ReactNode;
}) {
  return (
    <section className="lP4odW_hero" aria-labelledby="page-title">
      <div className="ma3IoW_container">
        <Breadcrumbs routeId={routeId} />
        <p className="lP4odW_eyebrow" data-reveal="true">
          {eyebrow}
        </p>
        <h1 id="page-title" className="ma3IoW_h1 lP4odW_heroTitle" data-reveal="true">
          {title}
        </h1>
        {definition ? (
          <p className="ma3IoW_bodyL lP4odW_heroSub" data-reveal="true">
            {definition}
          </p>
        ) : null}
        <div data-reveal="true" style={{ marginTop: "1.5rem" }}>
          <DemoButton lane={lane} from={routeId} />
        </div>
        {children}
      </div>
    </section>
  );
}
