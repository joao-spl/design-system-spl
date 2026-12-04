import React from "react";
import { Icon } from "../core/Icon.jsx";

const TONES = {
  info: { icon: "info", color: "var(--spl-azul-claro)" },
  success: { icon: "check-circle", color: "var(--status-success)" },
  warning: { icon: "alert-triangle", color: "var(--spl-goiaba)" },
  danger: { icon: "alert-circle", color: "var(--status-danger)" },
};

/** Inline confirmation strip. Navy panel, coloured icon, no emoji. */
export function Toast({ tone = "info", title, message, onClose, style, ...rest }) {
  const t = TONES[tone];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "var(--space-3)",
        padding: "var(--space-4)",
        background: "var(--surface-inverse-deep)",
        color: "var(--text-inverse)",
        borderRadius: "var(--radius-md)",
        borderLeft: `3px solid ${t.color}`,
        boxShadow: "var(--shadow-md)",
        maxWidth: 420,
        ...style,
      }}
      {...rest}
    >
      <Icon name={t.icon} size={18} color={t.color} style={{ marginTop: 2 }} />
      <div>
        {title ? <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)" }}>{title}</div> : null}
        {message ? <div style={{ fontSize: "var(--text-xs)", color: "rgba(255,255,255,.75)", marginTop: 2 }}>{message}</div> : null}
      </div>
      {onClose ? <Icon name="x" size={14} color="rgba(255,255,255,.6)" style={{ marginLeft: "auto", cursor: "pointer" }} onClick={onClose} /> : null}
    </div>
  );
}
