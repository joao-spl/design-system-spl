import React from "react";
import { Logo } from "../brand/Logo.jsx";
import { Icon } from "../core/Icon.jsx";

/** Site footer: navy field, white lockup, link columns, payoff line. */
export function Footer({ columns = [], payoff = "Respeito pela sua história.", assetBase = "assets", social = ["instagram", "linkedin", "youtube"], style, ...rest }) {
  return (
    <footer style={{ background: "var(--surface-inverse-deep)", color: "var(--text-inverse)", padding: "var(--space-9) var(--gutter-page-lg) var(--space-6)", ...style }} {...rest}>
      <div style={{ display: "grid", gridTemplateColumns: `1.4fr repeat(${Math.max(columns.length, 1)}, 1fr)`, gap: "var(--space-7)", maxWidth: "var(--max-content)", margin: "0 auto" }}>
        <div>
          <Logo variant="white" width={168} assetBase={assetBase} />
          <p style={{ marginTop: "var(--space-5)", fontSize: "var(--text-h3)", fontWeight: "var(--weight-light)", lineHeight: "1.2", color: "var(--spl-branco)", maxWidth: "18ch" }}>{payoff}</p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <div className="spl-eyebrow" style={{ color: "var(--spl-azul-claro)", marginBottom: "var(--space-4)" }}>{c.title}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {c.links.map((l) => (
                <a key={l} href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: "var(--text-sm)", color: "rgba(255,255,255,.72)", textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", maxWidth: "var(--max-content)", margin: "var(--space-8) auto 0", paddingTop: "var(--space-5)", borderTop: "1px solid rgba(255,255,255,.15)" }}>
        <span style={{ fontSize: "var(--text-xs)", color: "rgba(255,255,255,.55)" }}>© {new Date().getFullYear()} SPL Engenharia. Todos os direitos reservados.</span>
        <div style={{ display: "flex", gap: "var(--space-3)", marginLeft: "auto" }}>
          {social.map((s) => <Icon key={s} name={s} size={18} color="rgba(255,255,255,.72)" />)}
        </div>
      </div>
    </footer>
  );
}
