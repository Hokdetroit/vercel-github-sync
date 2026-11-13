/** A clearly labeled "Example data" image frame for screenshots. */
export function ExampleScreenshot({
  caption = "Example data",
  alt = "Example screenshot of the Studio Escrow interface using clearly fake data",
  src,
}: {
  caption?: string;
  alt?: string;
  src?: string;
}) {
  return (
    <figure
      style={{
        margin: "1.5rem 0",
        border: "1px solid var(--line)",
        borderRadius: 16,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          aspectRatio: "16 / 10",
          background: "var(--soft)",
          display: "grid",
          placeItems: "center",
          color: "var(--grey)",
          backgroundImage: src ? `url(${src})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        role="img"
        aria-label={alt}
      >
        {!src ? <span style={{ fontSize: 14 }}>Example data — screenshot placeholder</span> : null}
      </div>
      <figcaption
        style={{
          padding: "0.6rem 1rem",
          fontSize: 13,
          color: "var(--grey)",
          borderTop: "1px solid var(--line)",
        }}
      >
        {caption} — clearly fake data shown for illustration only.
      </figcaption>
    </figure>
  );
}
