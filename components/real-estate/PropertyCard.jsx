import React from "react";
import { Tag } from "../core/Tag.jsx";
import { Icon } from "../core/Icon.jsx";

/** An empreendimento in a listing — the brandbook's own card (Botaniq Home, Paulínia, 2 Dorms., Lançamento). */
export function PropertyCard({ name, kind, city, status, attributes = [], image, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        background: "var(--surface-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)",
        transform: hover ? "translateY(-2px)" : "none",
        transition: "var(--motion-enter)",
        cursor: onClick ? "pointer" : undefined,
        ...style,
      }}
      {...rest}
    >
      <div style={{ position: "relative", height: 208, background: image ? `url(${image}) center/cover` : "var(--surface-muted)" }}>
        {!image ? (
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: "var(--text-xs)", color: "var(--spl-cinza-escuro)", letterSpacing: "var(--tracking-eyebrow)", textTransform: "uppercase" }}>Foto do empreendimento</div>
        ) : null}
        {status ? <Tag tone="accent" style={{ position: "absolute", top: "var(--space-3)", left: "var(--space-3)" }}>{status}</Tag> : null}
      </div>
      <div style={{ padding: "var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <div>
          <h3 style={{ fontSize: "var(--text-h4)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)", lineHeight: 1.15 }}>{name}</h3>
          {kind ? <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--weight-light)", color: "var(--text-muted)" }}>{kind}</div> : null}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)", fontSize: "var(--text-sm)", color: "var(--text-body)" }}>
          {city ? (
            <span style={{ display: "flex", alignItems: "center", gap: "var(--space-1)" }}><Icon name="map-pin" size={15} color="var(--spl-azul-claro)" />{city}</span>
          ) : null}
          {attributes.map((a) => (
            <span key={a.label} style={{ display: "flex", alignItems: "center", gap: "var(--space-1)" }}><Icon name={a.icon} size={15} color="var(--spl-azul-claro)" />{a.label}</span>
          ))}
        </div>
        <span style={{ display: "flex", alignItems: "center", gap: "var(--space-1)", marginTop: "var(--space-1)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: hover ? "var(--spl-azul-medio)" : "var(--spl-azul-claro)" }}>
          Ver empreendimento <Icon name="arrow-right" size={15} />
        </span>
      </div>
    </article>
  );
}
