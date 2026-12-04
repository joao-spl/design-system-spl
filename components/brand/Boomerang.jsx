import React from "react";
import { BOOMERANG_VIEWBOX, IDA_D, VOLTA_D } from "./boomerangPaths.js";

/** The brand's signature shape, taken from the logo icon. Direction carries meaning. */
export function Boomerang({ direction = "ida", color = "var(--spl-azul-claro)", size = 96, rotate = 0, opacity = 1, style, ...rest }) {
  return (
    <svg
      viewBox={BOOMERANG_VIEWBOX}
      width={size}
      aria-hidden="true"
      style={{ display: "block", overflow: "visible", transform: rotate ? `rotate(${rotate}deg)` : undefined, opacity, ...style }}
      {...rest}
    >
      <path d={direction === "ida" ? IDA_D : VOLTA_D} fill={color} />
    </svg>
  );
}
