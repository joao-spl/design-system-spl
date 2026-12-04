import React from "react";
import { Icon } from "./Icon.jsx";

const HEIGHT = { sm: "var(--control-h-sm)", md: "var(--control-h-md)", lg: "var(--control-h-lg)" };
const FONT = { sm: "var(--text-sm)", md: "var(--text-md)", lg: "var(--text-md)" };

const VARIANTS = {
  primary: { background: "var(--action-primary)", color: "var(--action-primary-text)", border: "1px solid var(--action-primary)" },
  secondary: { background: "transparent", color: "var(--action-secondary-text)", border: "1px solid var(--action-primary)" },
  accent: { background: "var(--action-accent)", color: "var(--text-inverse)", border: "1px solid var(--action-accent)" },
  highlight: { background: "var(--action-highlight)", color: "var(--spl-azul-escuro)", border: "1px solid var(--action-highlight)" },
  ghost: { background: "transparent", color: "var(--action-secondary-text)", border: "1px solid transparent" },
  inverse: { background: "var(--spl-branco)", color: "var(--spl-azul-medio)", border: "1px solid var(--spl-branco)" },
};
const HOVER = {
  primary: { background: "var(--action-primary-hover)", borderColor: "var(--action-primary-hover)" },
  secondary: { background: "var(--spl-azul-medio-06)" },
  accent: { background: "var(--action-accent-hover)", borderColor: "var(--action-accent-hover)" },
  highlight: { background: "var(--action-highlight-hover)", borderColor: "var(--action-highlight-hover)" },
  ghost: { background: "var(--spl-azul-medio-06)" },
  inverse: { background: "var(--spl-cinza-claro)", borderColor: "var(--spl-cinza-claro)" },
};

/** The primary call to action. Square-ish, confident, never gradient. */
export function Button({ variant = "primary", size = "md", icon, iconAfter, fullWidth, disabled, children, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-2)",
        height: HEIGHT[size],
        padding: `0 ${size === "sm" ? 14 : 20}px`,
        width: fullWidth ? "100%" : undefined,
        fontFamily: "var(--font-core)",
        fontSize: FONT[size],
        fontWeight: "var(--weight-semibold)",
        letterSpacing: "-0.01em",
        borderRadius: "var(--radius-sm)",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "var(--motion-hover)",
        transform: press && !disabled ? "translateY(1px)" : "none",
        ...VARIANTS[variant],
        ...(hover && !disabled ? HOVER[variant] : null),
        ...(disabled ? { background: "var(--action-disabled)", color: "var(--action-disabled-text)", borderColor: "var(--action-disabled)" } : null),
        ...style,
      }}
      {...rest}
    >
      {icon ? <Icon name={icon} size={size === "sm" ? 16 : 18} /> : null}
      {children}
      {iconAfter ? <Icon name={iconAfter} size={size === "sm" ? 16 : 18} /> : null}
    </button>
  );
}
