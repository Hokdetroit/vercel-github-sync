import type { ReactNode } from "react";
import { href, type RouteId } from "@/lib/routes";

/** A "Book a demo" button that carries the current lane and source path. */
export function DemoButton({
  lane = "general",
  from,
  children = "Book a demo",
  variant = "pill",
}: {
  lane?: "medical" | "workforce" | "custom" | "general";
  from?: string;
  children?: ReactNode;
  variant?: "pill" | "ghost" | "text";
}) {
  const params = new URLSearchParams({ lane });
  if (from) params.set("from", from);
  const dest = `${href("scheduleDemo")}?${params.toString()}`;
  return (
    <a href={dest} className={`ma3IoW_link ma3IoW_link_${variant}`}>
      <span>{children}</span>
      <span className="ma3IoW_linkIcon" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
          <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </span>
    </a>
  );
}
