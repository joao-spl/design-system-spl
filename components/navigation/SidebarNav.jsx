import React from "react";
import { Logo } from "../brand/Logo.jsx";
import { Icon } from "../core/Icon.jsx";

/** Portal sidebar: navy panel, white lockup, icon + label rows. */
export function SidebarNav({ items = [], active, footer, assetBase = "assets", onNavigate, style, ...rest }) {
  return (
    <aside
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
        width: 260,
        padding: "var(--space-6) var(--space-4)",
        background: "var(--surface-inverse)",
        color: "var(--text-inverse)",
        ...style,
      }}
      {...rest}
    >
      <Logo variant="white" width={140} assetBase={assetBase} style={{ margin: "0 var(--space-3) var(--space-7)" }} />
      {items.map((it) => {
        const on = it.label === active;
        return (
          <button
            key={it.label}
            type="button"
            onClick={() => onNavigate && onNavigate(it.label)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-3)",
              width: "100%",
              height: 44,
              padding: "0 var(--space-3)",
              background: on ? "rgba(255,255,255,.12)" : "transparent",
              border: "none",
              borderLeft: `2px solid ${on ? "var(--spl-azul-claro)" : "transparent"}`,
              borderRadius: "var(--radius-sm)",
              fontFamily: "var(--font-core)",
              fontSize: "var(--text-sm)",
              fontWeight: on ? "var(--weight-semibold)" : "var(--weight-regular)",
              color: on ? "var(--spl-branco)" : "rgba(255,255,255,.72)",
              cursor: "pointer",
              textAlign: "left",
              transition: "var(--motion-hover)",
            }}
          >
            <Icon name={it.icon} size={18} />
            {it.label}
          </button>
        );
      })}
      <div style={{ marginTop: "auto" }}>{footer}</div>
    </aside>
  );
}
