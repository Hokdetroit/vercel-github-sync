import type { ReactNode } from "react";

/** A 40–60 word definition paragraph placed directly under the H1. */
export function DefinitionParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="ma3IoW_bodyL" data-reveal="true" style={{ maxWidth: "62ch" }}>
      {children}
    </p>
  );
}

/** An H2 phrased as a buyer question; the first child sentence answers it. */
export function QuestionSection({
  id,
  question,
  answer,
  children,
}: {
  id: string;
  question: ReactNode;
  answer?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} style={{ padding: "3rem 0" }}>
      <div className="ma3IoW_container">
        <h2 id={id} className="ma3IoW_h2" data-reveal="true">
          {question}
        </h2>
        {answer ? (
          <p className="ma3IoW_bodyL" data-reveal="true" style={{ maxWidth: "62ch" }}>
            {answer}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** Numbered steps list. */
export function StepsList({ steps }: { steps: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="se-steps" style={{ counterReset: "step", padding: 0, listStyle: "none" }}>
      {steps.map((step, i) => (
        <li
          key={i}
          data-reveal="true"
          style={{
            display: "grid",
            gridTemplateColumns: "2.5rem 1fr",
            gap: "1rem",
            padding: "1rem 0",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <span style={{ fontWeight: 600, color: "var(--blue)" }}>{i + 1}.</span>
          <div>
            <h3 className="ma3IoW_h5">{step.title}</h3>
            <p className="ma3IoW_bodyM ma3IoW_grey">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A real HTML table for comparisons and specs. */
export function SpecTable({
  caption,
  headers,
  rows,
}: {
  caption?: string;
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <table className="se-spec" style={{ width: "100%", borderCollapse: "collapse" }}>
      {caption ? (
        <caption style={{ textAlign: "left", padding: "0.5rem 0", color: "var(--grey)" }}>
          {caption}
        </caption>
      ) : null}
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th
              key={i}
              scope="col"
              style={{
                textAlign: "left",
                padding: "0.75rem",
                borderBottom: "2px solid var(--ink)",
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri}>
            {row.map((cell, ci) => (
              <td key={ci} style={{ padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** "What it doesn't do" — honest limits, stated confidently. */
export function LimitsSection({ items }: { items: ReactNode[] }) {
  return (
    <section aria-labelledby="limits-title" style={{ padding: "3rem 0" }}>
      <div className="ma3IoW_container">
        <h2 id="limits-title" className="ma3IoW_h2" data-reveal="true">
          What it doesn't do
        </h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "grid",
            gap: "0.75rem",
            marginTop: "1.5rem",
          }}
        >
          {items.map((item, i) => (
            <li
              key={i}
              data-reveal="true"
              style={{
                display: "grid",
                gridTemplateColumns: "1.5rem 1fr",
                gap: "0.5rem",
                padding: "0.75rem",
                border: "1px solid var(--line)",
                borderRadius: 12,
              }}
            >
              <span aria-hidden="true" style={{ color: "var(--grey)" }}>
                —
              </span>
              <span className="ma3IoW_bodyM">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
