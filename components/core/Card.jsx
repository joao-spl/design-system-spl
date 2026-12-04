import React from "react";

/** Generic content surface: white, hairline border, soft navy-tinted shadow, 8px radius. */
export function Card({ tone = "light", cut = false, interactive = false, padding = "var(--space-5)", children, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const tones = {
    light: { background: "var(--surface-card)", border: "1px solid var(--border-subtle)", color: "var(--text-body)" },
    subtle: { background: "var(--surface-subtle)", border: "1px solid var(--border-subtle)", color: "var(--text-body)" },
    navy: { background: "var(--surface-inverse)", border: "1px solid var(--surface-inverse)", color: "var(--text-inverse)" },
    deep: { background: "var(--surface-inverse-deep)", border: "1px solid var(--surface-inverse-deep)", color: "var(--text-inverse)" },
  };
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: "var(--radius-md)",
        padding,
        boxShadow: interactive && hover ? "var(--shadow-md)" : "var(--shadow-sm)",
        transform: interactive && hover ? "translateY(-2px)" : "none",
        transition: "var(--motion-enter)",
        cursor: interactive ? "pointer" : undefined,
        clipPath: cut ? "var(--clip-cut-br)" : undefined,
        ...tones[tone],
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
