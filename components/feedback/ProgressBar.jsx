import React from "react";

/** Construction / step progress. Cyan fill on light grey track. */
export function ProgressBar({ value = 0, label, showValue = true, tone = "accent", style, ...rest }) {
  const fill = { accent: "var(--spl-azul-claro)", navy: "var(--spl-azul-medio)", highlight: "var(--spl-goiaba)" }[tone];
  return (
    <div style={style} {...rest}>
      {label || showValue ? (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-2)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>
          <span>{label}</span>
          {showValue ? <span>{value}%</span> : null}
        </div>
      ) : null}
      <div style={{ height: 8, borderRadius: "var(--radius-pill)", background: "var(--surface-muted)", overflow: "hidden" }}>
        <div style={{ width: `${Math.max(0, Math.min(100, value))}%`, height: "100%", background: fill, borderRadius: "var(--radius-pill)", transition: `width var(--dur-slow) var(--ease-out)` }} />
      </div>
    </div>
  );
}
