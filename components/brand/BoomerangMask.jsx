import React from "react";
import { BOOMERANG_VIEWBOX, IDA_D, VOLTA_D } from "./boomerangPaths.js";

let uid = 0;

/** Clips an image (or any children) into a boomerang silhouette. */
export function BoomerangMask({ direction = "ida", src, alt = "", width = "100%", height = 320, children, style, ...rest }) {
  const id = React.useMemo(() => `splmask${++uid}`, []);
  const [x, y, w, h] = BOOMERANG_VIEWBOX.split(" ").map(Number);
  return (
    <div style={{ position: "relative", width, height, ...style }} {...rest}>
      <svg viewBox={BOOMERANG_VIEWBOX} width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <clipPath id={id} clipPathUnits="objectBoundingBox" transform={`scale(${1 / w},${1 / h}) translate(${-x},${-y})`}>
          <path d={direction === "ida" ? IDA_D : VOLTA_D} />
        </clipPath>
      </svg>
      <div style={{ width: "100%", height: "100%", clipPath: `url(#${id})`, overflow: "hidden", background: "var(--surface-muted)" }}>
        {src ? <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : children}
      </div>
    </div>
  );
}
