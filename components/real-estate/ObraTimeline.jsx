import React from "react";
import { Icon } from "../core/Icon.jsx";

/** Vertical construction-stage timeline for the client portal. */
export function ObraTimeline({ steps = [], style, ...rest }) {
  return (
    <ol style={{ listStyle: "none", margin: 0, padding: 0, ...style }} {...rest}>
      {steps.map((s, i) => {
        const done = s.state === "done";
        const current = s.state === "current";
        const color = done ? "var(--spl-azul-medio)" : current ? "var(--spl-azul-claro)" : "var(--spl-cinza-medio)";
        return (
          <li key={s.label} style={{ display: "flex", gap: "var(--space-4)", paddingBottom: i === steps.length - 1 ? 0 : "var(--space-5)" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ display: "grid", placeItems: "center", width: 26, height: 26, borderRadius: "var(--radius-pill)", background: done || current ? color : "transparent", border: `1px solid ${color}` }}>
                {done ? <Icon name="check" size={14} color="var(--spl-branco)" /> : current ? <span style={{ width: 8, height: 8, borderRadius: "var(--radius-pill)", background: "var(--spl-branco)" }} /> : null}
              </span>
              {i === steps.length - 1 ? null : <span style={{ flex: 1, width: 1, background: "var(--border-default)", marginTop: 4 }} />}
            </div>
            <div style={{ paddingTop: 2 }}>
              <div style={{ fontSize: "var(--text-sm)", fontWeight: current ? "var(--weight-semibold)" : "var(--weight-medium)", color: done || current ? "var(--spl-azul-medio)" : "var(--text-muted)" }}>{s.label}</div>
              {s.detail ? <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", marginTop: 2 }}>{s.detail}</div> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
