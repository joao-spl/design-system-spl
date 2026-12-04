import React from "react";
import { Icon } from "../core/Icon.jsx";

/** Single-line text field with label, optional icon and hint/error text. */
export function Input({ label, hint, error, icon, multiline, rows = 4, disabled, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const Tag = multiline ? "textarea" : "input";
  const border = error ? "var(--status-danger)" : focus ? "var(--spl-azul-claro)" : "var(--border-default)";
  return (
    <label style={{ display: "block", ...style }}>
      {label ? (
        <span style={{ display: "block", marginBottom: "var(--space-2)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: "var(--spl-azul-medio)" }}>{label}</span>
      ) : null}
      <span style={{ position: "relative", display: "block" }}>
        {icon ? <Icon name={icon} size={18} color="var(--spl-cinza-escuro)" style={{ position: "absolute", left: 14, top: multiline ? 15 : "calc(50% - 9px)" }} /> : null}
        <Tag
          rows={multiline ? rows : undefined}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            width: "100%",
            height: multiline ? "auto" : "var(--control-h-md)",
            padding: multiline ? "12px var(--space-4)" : `0 var(--space-4) 0 ${icon ? 42 : 16}px`,
            fontFamily: "var(--font-core)",
            fontSize: "var(--text-md)",
            lineHeight: multiline ? "var(--leading-body)" : undefined,
            color: "var(--text-body)",
            background: disabled ? "var(--surface-subtle)" : "var(--surface-card)",
            border: `1px solid ${border}`,
            borderRadius: "var(--radius-sm)",
            outline: "none",
            boxShadow: focus ? "0 0 0 3px var(--spl-azul-claro-12)" : "none",
            transition: "var(--motion-hover)",
            resize: multiline ? "vertical" : undefined,
          }}
          {...rest}
        />
      </span>
      {error || hint ? (
        <span style={{ display: "block", marginTop: "var(--space-2)", fontSize: "var(--text-xs)", color: error ? "var(--status-danger)" : "var(--text-muted)" }}>{error || hint}</span>
      ) : null}
    </label>
  );
}
