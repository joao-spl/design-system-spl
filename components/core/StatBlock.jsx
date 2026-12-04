import React from "react";

/** A number and its label, set in the brand's high-contrast type pairing. */
export function StatBlock({ value, label, tone = "navy", align = "left", style, ...rest }) {
  const colors = { navy: "var(--spl-azul-medio)", accent: "var(--spl-azul-claro)", highlight: "var(--spl-goiaba)", inverse: "var(--text-inverse)" };
  return (
    <div style={{ textAlign: align, ...style }} {...rest}>
      <div style={{ fontSize: "var(--text-display-3)", fontWeight: "var(--weight-extrabold)", lineHeight: "var(--leading-display)", letterSpacing: "var(--tracking-display)", color: colors[tone] }}>{value}</div>
      <div style={{ marginTop: "var(--space-2)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-light)", color: tone === "inverse" ? "rgba(255,255,255,.75)" : "var(--text-muted)" }}>{label}</div>
    </div>
  );
}
