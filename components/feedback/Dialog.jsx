import React from "react";
import { IconButton } from "../core/IconButton.jsx";

/** Centred modal over a navy scrim. */
export function Dialog({ open = true, title, description, footer, width = 480, onClose, children, style, ...rest }) {
  if (!open) return null;
  return (
    <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: "rgba(0,13,53,.55)", backdropFilter: "blur(2px)", zIndex: 50 }}>
      <div
        role="dialog"
        aria-modal="true"
        style={{ width, maxWidth: "92%", padding: "var(--space-6)", background: "var(--surface-card)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-lg)", ...style }}
        {...rest}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--space-4)" }}>
          <div>
            {title ? <h3 style={{ fontSize: "var(--text-h3)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)" }}>{title}</h3> : null}
            {description ? <p style={{ marginTop: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{description}</p> : null}
          </div>
          {onClose ? <IconButton icon="x" size="sm" aria-label="Fechar" onClick={onClose} style={{ marginLeft: "auto" }} /> : null}
        </div>
        {children ? <div style={{ marginTop: "var(--space-5)" }}>{children}</div> : null}
        {footer ? <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-3)", marginTop: "var(--space-6)" }}>{footer}</div> : null}
      </div>
    </div>
  );
}
