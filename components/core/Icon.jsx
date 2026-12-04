import React from "react";
import { ICON_PATHS, ICON_ALIASES } from "./iconPaths.js";

/** Outline icon, rendered as inline SVG from the local icon registry. */
export function Icon({ name, size = 20, color = "currentColor", strokeWeight = "regular", style, ...rest }) {
  const key = ICON_PATHS[name] ? name : ICON_ALIASES[name] || name;
  const body = ICON_PATHS[key];
  if (!body) {
    if (typeof console !== "undefined") console.warn("[SPL Icon] unknown icon:", name);
    return null;
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWeight === "light" ? 1.5 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-icon={name}
      style={{ display: "inline-block", flex: "0 0 auto", verticalAlign: "middle", ...style }}
      dangerouslySetInnerHTML={{ __html: body }}
      {...rest}
    />
  );
}
