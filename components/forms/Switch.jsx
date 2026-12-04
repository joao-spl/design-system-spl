import React from "react";

/** On/off toggle. Cyan when on — the brand's "point of light". */
export function Switch({ label, checked, defaultChecked, disabled, onChange, style, ...rest }) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = checked === undefined ? inner : checked;
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.55 : 1, ...style }}>
      <input type="checkbox" role="switch" checked={on} disabled={disabled} onChange={(e) => { if (checked === undefined) setInner(e.target.checked); onChange && onChange(e); }} style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} {...rest} />
      <span style={{ position: "relative", width: 44, height: 24, borderRadius: "var(--radius-pill)", background: on ? "var(--spl-azul-claro)" : "var(--spl-cinza-medio)", transition: "var(--motion-hover)" }}>
        <span style={{ position: "absolute", top: 3, left: on ? 23 : 3, width: 18, height: 18, borderRadius: "var(--radius-pill)", background: "var(--spl-branco)", boxShadow: "var(--shadow-sm)", transition: `left var(--dur-fast) var(--ease-standard)` }} />
      </span>
      {label ? <span style={{ fontSize: "var(--text-sm)" }}>{label}</span> : null}
    </label>
  );
}
