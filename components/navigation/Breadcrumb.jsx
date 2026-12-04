import React from "react";
import { Icon } from "../core/Icon.jsx";

/** Path trail. Last item is the current page and is not a link. */
export function Breadcrumb({ items = [], tone = "light", style, ...rest }) {
  const inverse = tone === "inverse";
  return (
    <nav style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-xs)", ...style }} {...rest}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={it}>
            {last ? (
              <span style={{ color: inverse ? "var(--spl-branco)" : "var(--spl-azul-medio)", fontWeight: "var(--weight-semibold)" }}>{it}</span>
            ) : (
              <a href="#" onClick={(e) => e.preventDefault()} style={{ color: inverse ? "rgba(255,255,255,.7)" : "var(--text-muted)", textDecoration: "none" }}>{it}</a>
            )}
            {!last ? <Icon name="chevron-right" size={12} color={inverse ? "rgba(255,255,255,.5)" : "var(--spl-cinza-escuro)"} /> : null}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
