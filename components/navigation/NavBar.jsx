import React from "react";
import { Logo } from "../brand/Logo.jsx";
import { Button } from "../core/Button.jsx";

/** Website top navigation: lockup left, links centre-right, portal actions right. */
export function NavBar({ items = [], active, tone = "light", assetBase = "assets", cta = "Portal do cliente", onNavigate, style, ...rest }) {
  const inverse = tone === "inverse";
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 88,
        padding: "0 var(--gutter-page-lg)",
        background: inverse ? "transparent" : "var(--surface-card)",
        borderBottom: inverse ? "1px solid rgba(255,255,255,.18)" : "1px solid var(--border-subtle)",
        ...style,
      }}
      {...rest}
    >
      <Logo variant={inverse ? "white" : "duotone"} width={150} assetBase={assetBase} />
      <nav style={{ display: "flex", alignItems: "center", gap: "var(--space-5)", marginLeft: "auto" }}>
        {items.map((it) => {
          const label = typeof it === "string" ? it : it.label;
          const on = label === active;
          return (
            <a
              key={label}
              href="#"
              onClick={(e) => { e.preventDefault(); onNavigate && onNavigate(label); }}
              style={{
                fontSize: "var(--text-sm)",
                fontWeight: on ? "var(--weight-semibold)" : "var(--weight-medium)",
                color: inverse ? "var(--spl-branco)" : on ? "var(--spl-azul-medio)" : "var(--text-muted)",
                textDecoration: "none",
                paddingBottom: 4,
                borderBottom: on ? "2px solid var(--spl-azul-claro)" : "2px solid transparent",
                transition: "var(--motion-hover)",
              }}
            >
              {label}
            </a>
          );
        })}
        {cta ? <Button size="sm" variant={inverse ? "inverse" : "secondary"} iconAfter="lock">{cta}</Button> : null}
      </nav>
    </header>
  );
}
