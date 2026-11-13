import { createFileRoute, notFound, redirect, useNavigate } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ComponentsReview } from "@/components/site/components-review";

/**
 * Catch-all route.
 *
 * - `/_components` → hidden component review page (noindex, not in sitemap).
 * - `/index-clone` → 301 redirect to `/` (the homepage content now lives at /).
 * - A known set of mirror slugs → the matching `<slug>-clone.html` served in a
 *   full-viewport iframe so every <script> executes verbatim.
 * - Anything else → a real 404 status with a helpful page linking to the
 *   Medical Suite, Platform, Pricing and Book a demo.
 */

const MIRROR_SLUGS = new Set([
  "about-us",
  "get-started",
  "privacy-policy",
  "terms-of-service",
  "industries/health-cpg",
  "industries/health-tech",
  "industries/research-peptides",
  "industries/telehealth",
  "partners/downloads/healthcare-application-checklist",
  "partners/downloads/healthcare-certification-step-by-step-guide",
  "partners/downloads/legitscript-101-guide",
  "partners/downloads/legitscript-certification-for-telehealth-healthcare",
  "partners/downloads/legitscript-enterprise-partner-for-healthcare-telehealth",
  "case-studies/anagen",
  "case-studies/conditionstick",
  "case-studies/drwell",
  "case-studies/eve-health",
  "case-studies/find-lina",
  "case-studies/genoplex",
  "case-studies/graymatter",
  "case-studies/hyperfuel",
  "case-studies/mevo-health",
  "case-studies/nudalabs",
  "case-studies/olivara",
  "case-studies/peptilab",
  "case-studies/saga",
  "case-studies/trimrx",
  "case-studies/verve",
  "case-studies/vetgo",
  "case-studies/vitalharmony",
  "case-studies/wellvia",
  "case-studies/zaon",
]);

export const Route = createFileRoute("/$")({
  head: ({ params }) => {
    const slug = (params._splat ?? "").replace(/\/+$/, "");
    const isReview = slug === "_components";
    const title = isReview ? "Component review | Studio Escrow" : "Page not found | Studio Escrow";
    const description = isReview
      ? "Internal component review page. Not indexed."
      : "This page could not be found. Explore the Medical Suite, Platform, Pricing, or book a demo.";
    const robots = isReview ? "noindex, nofollow" : "index, follow";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: robots },
        { property: "og:type", content: "website" },
      ],
    };
  },
  beforeLoad: ({ params }): never => {
    const slug = (params._splat ?? "").replace(/\/+$/, "");
    // The old homepage mirror is now the real homepage.
    if (slug === "index-clone") {
      throw redirect({ to: "/", statusCode: 301 });
    }
    // Hidden internal review page and known mirror slugs render in the
    // component below. Anything else → a real 404 status.
    if (slug !== "_components" && !(slug && MIRROR_SLUGS.has(slug))) {
      throw notFound();
    }
    // Non-throwing paths (review page + mirror slugs) contribute no context.
    return undefined as never;
  },
  component: MirrorPage,
  notFoundComponent: NotFound,
});

function MirrorPage() {
  const { _splat } = Route.useParams();
  const slug = (_splat ?? "").replace(/\/+$/, "");

  // Hidden internal component review page.
  if (slug === "_components") {
    return <ComponentsReview />;
  }

  const src = `/${slug}-clone.html`;
  return (
    <iframe
      src={src}
      title={`Studio Escrow — ${slug}`}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
        margin: 0,
        padding: 0,
        display: "block",
      }}
      allow="autoplay; fullscreen; picture-in-picture"
    />
  );
}

function NotFound() {
  const navigate = useNavigate();
  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: 560, textAlign: "center" }}>
        <p
          style={{
            color: "var(--blue)",
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontSize: 13,
          }}
        >
          404 — Page not found
        </p>
        <h1
          style={{
            fontSize: "clamp(28px, 5vw, 44px)",
            margin: "0.5rem 0 1rem",
            letterSpacing: "-0.03em",
          }}
        >
          We couldn't find that page.
        </h1>
        <p style={{ color: "var(--grey)", margin: "0 0 1.75rem", lineHeight: 1.6 }}>
          The link may be old or moved. Here's where to go from here.
        </p>
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link to="/" style={linkBtn}>
            Back to home
          </Link>
          <Link to="/pricing" style={linkBtn}>
            See pricing
          </Link>
          <button
            type="button"
            onClick={() => navigate({ to: "/schedule-demo" })}
            style={{
              ...linkBtn,
              background: "var(--ink)",
              color: "#fff",
              borderColor: "var(--ink)",
            }}
          >
            Book a demo
          </button>
        </div>
      </div>
    </section>
  );
}

const linkBtn = {
  display: "inline-flex",
  alignItems: "center",
  padding: "0.6rem 1.1rem",
  border: "1px solid var(--line)",
  borderRadius: 99,
  background: "#fff",
  color: "var(--ink)",
  textDecoration: "none",
  fontSize: 15,
  fontWeight: 500,
} as const;
