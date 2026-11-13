/** Visible "Last updated" line. Pass today's real date (ISO). */
export function LastUpdated({ date }: { date: string }) {
  const formatted = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <p style={{ color: "var(--grey)", fontSize: 14, padding: "1rem 0" }}>
      Last updated {formatted}
    </p>
  );
}
