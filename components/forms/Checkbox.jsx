import React from "react";
import { Icon } from "../core/Icon.jsx";

/** Square checkbox, 4px radius, navy when checked. */
export function Checkbox({ label, checked, defaultChecked, disabled, onChange, style, ...rest }) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = checked === undefined ? inner : checked;
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.55 : 1, ...style }}>
      <input
        type="checkbox"
        checked={on}
        disabled={disabled}
        onChange={(e) => { if (checked === undefined) setInner(e.target.checked); onChange && onChange(e); }}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 20, height: 20, borderRadius: "var(--radius-sm)", background: on ? "var(--spl-azul-medio)" : "var(--surface-card)", border: `1px solid ${on ? "var(--spl-azul-medio)" : "var(--border-strong)"}`, transition: "var(--motion-hover)" }}>
        {on ? <Icon name="check" size={14} color="var(--spl-branco)" /> : null}
      </span>
      {label ? <span style={{ fontSize: "var(--text-sm)" }}>{label}</span> : null}
    </label>
  );
}
