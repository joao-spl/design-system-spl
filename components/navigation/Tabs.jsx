import React from "react";

/** Underlined tab set for switching views inside a page. */
export function Tabs({ items = [], value, defaultValue, tone = "light", onChange, style, ...rest }) {
  const [inner, setInner] = React.useState(defaultValue || (typeof items[0] === "string" ? items[0] : items[0] && items[0].label));
  const current = value === undefined ? inner : value;
  const inverse = tone === "inverse";
  return (
    <div style={{ display: "flex", gap: "var(--space-6)", borderBottom: `1px solid ${inverse ? "rgba(255,255,255,.2)" : "var(--border-subtle)"}`, ...style }} {...rest}>
      {items.map((it) => {
        const label = typeof it === "string" ? it : it.label;
        const on = label === current;
        return (
          <button
            key={label}
            type="button"
            onClick={() => { if (value === undefined) setInner(label); onChange && onChange(label); }}
            style={{
              padding: "0 0 var(--space-3)",
              background: "none",
              border: "none",
              borderBottom: `2px solid ${on ? "var(--spl-azul-claro)" : "transparent"}`,
              marginBottom: -1,
              fontFamily: "var(--font-core)",
              fontSize: "var(--text-sm)",
              fontWeight: on ? "var(--weight-semibold)" : "var(--weight-medium)",
              color: inverse ? (on ? "var(--spl-branco)" : "rgba(255,255,255,.7)") : on ? "var(--spl-azul-medio)" : "var(--text-muted)",
              cursor: "pointer",
              transition: "var(--motion-hover)",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
