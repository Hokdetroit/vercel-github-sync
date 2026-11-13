import { PLAN_LIST, PLANS } from "@/lib/site-config";

/** Pricing cards reading from the config module. */
export function PricingCards() {
  return (
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "1.25rem",
      }}
    >
      {PLAN_LIST.map((plan) => (
        <li
          key={plan.id}
          style={{
            border: "1px solid var(--line)",
            borderRadius: 16,
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <h3 className="ma3IoW_h5">{plan.name}</h3>
          <p style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.03em" }}>{plan.label}</p>
          <p className="ma3IoW_bodyM ma3IoW_grey">{plan.tagline}</p>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              display: "grid",
              gap: "0.4rem",
              marginTop: "0.5rem",
            }}
          >
            {plan.features.map((f) => (
              <li key={f} style={{ fontSize: 14, color: "var(--grey)" }}>
                ✓ {f}
              </li>
            ))}
          </ul>
          <a
            href={plan.cta.href}
            style={{ marginTop: "auto", alignSelf: "flex-start" }}
            className="ma3IoW_link"
          >
            <span>{plan.cta.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export { PLANS };
