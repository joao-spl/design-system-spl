import React from "react";
import { Icon } from "../core/Icon.jsx";
import { Button } from "../core/Button.jsx";

/** The imóveis finder: a card holding filters plus one primary action. */
export function SearchBar({ placeholder = "O que você está procurando?", filters = [], action = "Ver todos os imóveis", elevated = true, onAction, style, ...rest }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        padding: "var(--space-3)",
        background: "var(--surface-card)",
        borderRadius: "var(--radius-md)",
        boxShadow: elevated ? "var(--shadow-lg)" : "none",
        border: elevated ? "none" : "1px solid var(--border-subtle)",
        flexWrap: "wrap",
        ...style,
      }}
      {...rest}
    >
      <div style={{ position: "relative", flex: "1 1 260px", minWidth: 200 }}>
        <Icon name="search" size={18} color="var(--spl-cinza-escuro)" style={{ position: "absolute", left: 12, top: "calc(50% - 9px)" }} />
        <input
          placeholder={placeholder}
          style={{ width: "100%", height: "var(--control-h-md)", padding: "0 12px 0 40px", fontFamily: "var(--font-core)", fontSize: "var(--text-md)", color: "var(--text-body)", background: "var(--surface-subtle)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", outline: "none" }}
        />
      </div>
      {filters.map((f) => (
        <select key={f.label} style={{ height: "var(--control-h-md)", padding: "0 var(--space-4)", appearance: "none", fontFamily: "var(--font-core)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-medium)", color: "var(--spl-azul-medio)", background: "var(--surface-subtle)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", minWidth: 150 }}>
          <option>{f.label}</option>
          {(f.options || []).map((o) => <option key={o}>{o}</option>)}
        </select>
      ))}
      <Button variant="primary" iconAfter="arrow-right" onClick={onAction}>{action}</Button>
    </div>
  );
}
