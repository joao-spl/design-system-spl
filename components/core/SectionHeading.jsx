import React from "react";

/** Eyebrow + title + optional accent word, the brand's standard section opener. */
export function SectionHeading({ eyebrow, title, accent, description, tone = "light", align = "left", style, ...rest }) {
  const inverse = tone === "inverse";
  return (
    <header style={{ maxWidth: "var(--max-prose)", textAlign: align, marginInline: align === "center" ? "auto" : undefined, ...style }} {...rest}>
      {eyebrow ? (
        <div className="spl-eyebrow" style={{ color: inverse ? "var(--spl-azul-claro)" : "var(--spl-azul-claro)", marginBottom: "var(--space-3)" }}>{eyebrow}</div>
      ) : null}
      <h2 style={{ fontSize: "var(--text-h1)", fontWeight: "var(--weight-extrabold)", letterSpacing: "var(--tracking-display)", lineHeight: "1.04", color: inverse ? "var(--text-inverse)" : "var(--text-strong)" }}>
        {title}
        {accent ? <> <span style={{ color: "var(--spl-azul-claro)" }}>{accent}</span><span style={{ color: "var(--spl-azul-claro)" }}>.</span></> : null}
      </h2>
      {description ? (
        <p style={{ marginTop: "var(--space-4)", fontSize: "var(--text-lg)", fontWeight: "var(--weight-light)", color: inverse ? "rgba(255,255,255,.78)" : "var(--text-muted)" }}>{description}</p>
      ) : null}
    </header>
  );
}
