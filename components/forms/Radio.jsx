import React from "react";

/** Single choice from a small set. Renders a vertical or inline group. */
export function Radio({ name, options = [], value, defaultValue, direction = "column", onChange, style, ...rest }) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value === undefined ? inner : value;
  return (
    <div role="radiogroup" style={{ display: "flex", flexDirection: direction, gap: direction === "column" ? "var(--space-3)" : "var(--space-5)", ...style }} {...rest}>
      {options.map((o) => {
        const v = typeof o === "string" ? o : o.value;
        const l = typeof o === "string" ? o : o.label;
        const on = current === v;
        return (
          <label key={v} style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", cursor: "pointer" }}>
            <input type="radio" name={name} value={v} checked={on} onChange={(e) => { if (value === undefined) setInner(v); onChange && onChange(e); }} style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} />
            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 20, height: 20, borderRadius: "var(--radius-pill)", border: `1px solid ${on ? "var(--spl-azul-medio)" : "var(--border-strong)"}`, transition: "var(--motion-hover)" }}>
              {on ? <span style={{ width: 10, height: 10, borderRadius: "var(--radius-pill)", background: "var(--spl-azul-medio)" }} /> : null}
            </span>
            <span style={{ fontSize: "var(--text-sm)" }}>{l}</span>
          </label>
        );
      })}
    </div>
  );
}
