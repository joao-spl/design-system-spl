import React from "react";
import { Icon } from "./Icon.jsx";

const SIZES = { sm: 36, md: 44, lg: 56 };

/** Square icon-only control for toolbars and carousels. Always give it an aria-label. */
export function IconButton({ icon, size = "md", variant = "secondary", shape = "square", disabled, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const tone =
    variant === "primary"
      ? { background: "var(--action-primary)", color: "var(--text-inverse)", border: "1px solid var(--action-primary)" }
      : variant === "inverse"
      ? { background: "rgba(255,255,255,.14)", color: "var(--text-inverse)", border: "1px solid rgba(255,255,255,.45)" }
      : { background: "var(--surface-card)", color: "var(--spl-azul-medio)", border: "1px solid var(--border-default)" };
  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: SIZES[size],
        height: SIZES[size],
        borderRadius: shape === "pill" ? "var(--radius-pill)" : "var(--radius-sm)",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "var(--motion-hover)",
        opacity: disabled ? 0.5 : 1,
        ...tone,
        ...(hover && !disabled ? { borderColor: "var(--spl-azul-medio)", background: variant === "primary" ? "var(--action-primary-hover)" : variant === "inverse" ? "rgba(255,255,255,.26)" : "var(--spl-azul-medio-06)" } : null),
        ...style,
      }}
      {...rest}
    >
      <Icon name={icon} size={size === "sm" ? 16 : 20} />
    </button>
  );
}
