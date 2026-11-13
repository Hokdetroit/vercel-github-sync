import { Link } from "@tanstack/react-router";
import { href, routes, type RouteId } from "@/lib/routes";

/** A row of related page links with descriptive anchor text. */
export function RelatedPages({ ids }: { ids: RouteId[] }) {
  return (
    <nav aria-label="Related pages" style={{ padding: "2.5rem 0" }}>
      <div className="ma3IoW_container">
        <p className="lP4odW_eyebrow" data-reveal="true">
          Keep exploring
        </p>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "0.75rem",
            marginTop: "1rem",
          }}
        >
          {ids.map((id) => (
            <li key={id} data-reveal="true">
              <Link
                to={href(id)}
                style={{
                  display: "block",
                  padding: "1rem",
                  border: "1px solid var(--line)",
                  borderRadius: 12,
                  textDecoration: "none",
                  color: "var(--ink)",
                }}
              >
                <strong>{routes[id].name}</strong>
                <span
                  style={{ display: "block", color: "var(--grey)", fontSize: 14, marginTop: 4 }}
                >
                  {routes[id].description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
