import { DemoButton } from "./demo-button";
import { href, type RouteId } from "@/lib/routes";

/** Closing CTA band — always links to /schedule-demo. */
export function CtaBand({
  title,
  strong,
  lane = "general",
  from,
}: {
  title: string;
  strong: string;
  lane?: "medical" | "workforce" | "custom" | "general";
  from?: RouteId;
}) {
  return (
    <section className="lP4odW_closing" aria-labelledby="closing-title">
      <div className="ma3IoW_container lP4odW_closingInner" data-reveal="true">
        <h2 id="closing-title" className="ma3IoW_h2">
          {title} <strong>{strong}</strong>
        </h2>
        <div className="lP4odW_closingActions">
          <DemoButton lane={lane} from={from}>
            Book a demo
          </DemoButton>
          <a href={href("pricing")} className="ma3IoW_link ma3IoW_link_ghost">
            <span>See pricing</span>
            <span className="ma3IoW_linkIcon" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
