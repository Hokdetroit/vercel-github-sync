import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultNotFoundComponent: () => (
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
        </div>
      </section>
    ),
  });

  return router;
};
