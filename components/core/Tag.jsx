import React from "react";
import { Icon } from "./Icon.jsx";

const TONES = {
  neutral: { background: "var(--surface-muted)", color: "var(--spl-azul-medio)" },
  navy: { background: "var(--spl-azul-medio)", color: "var(--text-inverse)" },
  accent: { background: "var(--spl-azul-claro)", color: "var(--text-inverse)" },
  highlight: { background: "var(--spl-goiaba)", color: "var(--spl-azul-escuro)" },
  outline: { background: "transparent", color: "var(--spl-azul-medio)", border: "1px solid var(--border-default)" },
};

/** Small status or attribute label: "Lançamento", "2 Dorms.", "Obras 60%". */
export function Tag({ tone = "neutral", icon, children, style, ...rest }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-1)",
        height: 26,
        padding: "0 10px",
        borderRadius: "var(--radius-sm)",
        fontSize: "var(--text-xs)",
        fontWeight: "var(--weight-semibold)",
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
        ...TONES[tone],
        ...style,
      }}
      {...rest}
    >
      {icon ? <Icon name={icon} size={13} /> : null}
      {children}
    </span>
  );
}
