import React from "react";

const FILES = {
  navy: "logo-spl-navy.svg",
  white: "logo-spl-white.svg",
  duotone: "logo-spl-duotone.svg",
  cinza: "logo-spl-cinza.svg",
};
const ICON_FILES = {
  navy: "icone-bumerangue-navy.svg",
  white: "icone-bumerangue-white.svg",
  duotone: "icone-bumerangue-azul-claro.svg",
  cinza: "icone-bumerangue-navy.svg",
};

/** The SPL lockup (icon + logotipo) or the icon alone. Never re-typeset or recolour outside these variants. */
export function Logo({ variant = "navy", mark = "lockup", width, assetBase = "assets", style, ...rest }) {
  const isIcon = mark === "icon";
  const file = isIcon ? ICON_FILES[variant] : FILES[variant];
  const w = width || (isIcon ? 40 : 168);
  return (
    <img
      src={`${assetBase}/${file}`}
      alt="SPL Engenharia"
      style={{ width: w, minWidth: isIcon ? 32 : 120, display: "block", ...style }}
      {...rest}
    />
  );
}
