import React from "react";
import { Icon } from "../core/Icon.jsx";

/** Native select styled to match Input. */
export function Select({ label, hint, options = [], placeholder = "Selecione", disabled, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <label style={{ display: "block", ...style }}>
      {label ? (
        <span style={{ display: "block", marginBottom: "var(--space-2)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>{label}</span>
      ) : null}
      <span style={{ position: "relative", display: "block" }}>
        <select
          disabled={disabled}
          defaultValue=""
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            width: "100%",
            height: "var(--control-h-md)",
            padding: "0 42px 0 var(--space-4)",
            appearance: "none",
            fontFamily: "var(--font-core)",
            fontSize: "var(--text-md)",
            color: "var(--text-body)",
            background: disabled ? "var(--surface-subtle)" : "var(--surface-card)",
            border: `1px solid ${focus ? "var(--spl-azul-claro)" : "var(--border-default)"}`,
            borderRadius: "var(--radius-sm)",
            boxShadow: focus ? "0 0 0 3px var(--spl-azul-claro-12)" : "none",
            outline: "none",
            transition: "var(--motion-hover)",
          }}
          {...rest}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((o) => (
            <option key={typeof o === "string" ? o : o.value} value={typeof o === "string" ? o : o.value}>
              {typeof o === "string" ? o : o.label}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" size={18} color="var(--spl-azul-medio)" style={{ position: "absolute", right: 14, top: "calc(50% - 9px)", pointerEvents: "none" }} />
      </span>
      {hint ? <span style={{ display: "block", marginTop: "var(--space-2)", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{hint}</span> : null}
    </label>
  );
}
