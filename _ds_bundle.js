/* @ds-bundle: {"format":4,"namespace":"SPLEngenhariaDesignSystem_c3487c","components":[{"name":"Boomerang","sourcePath":"components/brand/Boomerang.jsx"},{"name":"BoomerangMask","sourcePath":"components/brand/BoomerangMask.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"BOOMERANG_VIEWBOX","sourcePath":"components/brand/boomerangPaths.js"},{"name":"VOLTA_D","sourcePath":"components/brand/boomerangPaths.js"},{"name":"IDA_D","sourcePath":"components/brand/boomerangPaths.js"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"},{"name":"StatBlock","sourcePath":"components/core/StatBlock.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"ICON_PATHS","sourcePath":"components/core/iconPaths.js"},{"name":"ICON_ALIASES","sourcePath":"components/core/iconPaths.js"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"SearchBar","sourcePath":"components/forms/SearchBar.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"SidebarNav","sourcePath":"components/navigation/SidebarNav.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"ObraTimeline","sourcePath":"components/real-estate/ObraTimeline.jsx"},{"name":"PropertyCard","sourcePath":"components/real-estate/PropertyCard.jsx"}],"sourceHashes":{"components/brand/Boomerang.jsx":"7668c96816df","components/brand/BoomerangMask.jsx":"5c883ca75c9f","components/brand/Logo.jsx":"f000687e4a62","components/brand/boomerangPaths.js":"9767c20de750","components/core/Button.jsx":"e6da59bdb414","components/core/Card.jsx":"3d9d970915d0","components/core/Icon.jsx":"76c665178531","components/core/IconButton.jsx":"91878a42e40b","components/core/SectionHeading.jsx":"dd38739e8dee","components/core/StatBlock.jsx":"563adad52d3b","components/core/Tag.jsx":"4a4b4d92fe4e","components/core/iconPaths.js":"e8441ee5b668","components/feedback/Dialog.jsx":"385e45ca1bd1","components/feedback/ProgressBar.jsx":"b2e93cfab88f","components/feedback/Toast.jsx":"5f4782e777f7","components/forms/Checkbox.jsx":"8c110e4ad25a","components/forms/Input.jsx":"e9b2474e17c9","components/forms/Radio.jsx":"ab4b41cbd381","components/forms/SearchBar.jsx":"cc15be0434d3","components/forms/Select.jsx":"8c4d6484f376","components/forms/Switch.jsx":"866f129dca38","components/navigation/Breadcrumb.jsx":"cb92f7d0935d","components/navigation/Footer.jsx":"7371d44d9e02","components/navigation/NavBar.jsx":"d36d29ed79a3","components/navigation/SidebarNav.jsx":"986f5b900f13","components/navigation/Tabs.jsx":"5660bc443f72","components/real-estate/ObraTimeline.jsx":"a6decfefe958","components/real-estate/PropertyCard.jsx":"4c4e347a8ec9","slides/slides.jsx":"cf7b74fe7922","ui_kits/portal/Dashboard.jsx":"3833fcff9930","ui_kits/portal/Documents.jsx":"fae2d3b5df96","ui_kits/portal/Login.jsx":"9ef01f026049","ui_kits/portal/Payments.jsx":"9dd4cc813389","ui_kits/portal/Portal.jsx":"79820855e81d","ui_kits/website/Detail.jsx":"5432af666a70","ui_kits/website/Home.jsx":"da7988576832","ui_kits/website/Institucional.jsx":"517f6bdfbb98","ui_kits/website/Listing.jsx":"24a20e688a45","ui_kits/website/Site.jsx":"2ffc9ce875a4","ui_kits/website/data.jsx":"f7cdf614d991"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SPLEngenhariaDesignSystem_c3487c = window.SPLEngenhariaDesignSystem_c3487c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const FILES = {
  navy: "logo-spl-navy.svg",
  white: "logo-spl-white.svg",
  duotone: "logo-spl-duotone.svg",
  cinza: "logo-spl-cinza.svg"
};
const ICON_FILES = {
  navy: "icone-bumerangue-navy.svg",
  white: "icone-bumerangue-white.svg",
  duotone: "icone-bumerangue-azul-claro.svg",
  cinza: "icone-bumerangue-navy.svg"
};

/** The SPL lockup (icon + logotipo) or the icon alone. Never re-typeset or recolour outside these variants. */
function Logo({
  variant = "navy",
  mark = "lockup",
  width,
  assetBase = "assets",
  style,
  ...rest
}) {
  const isIcon = mark === "icon";
  const file = isIcon ? ICON_FILES[variant] : FILES[variant];
  const w = width || (isIcon ? 40 : 168);
  return /*#__PURE__*/React.createElement("img", _extends({
    src: `${assetBase}/${file}`,
    alt: "SPL Engenharia",
    style: {
      width: w,
      minWidth: isIcon ? 32 : 120,
      display: "block",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/boomerangPaths.js
try { (() => {
// Path data lifted verbatim from assets/logo-spl.svg (the official mark).
// "volta" = upper boomerang (legacy / what SPL receives back).
// "ida"   = lower boomerang (delivery / what SPL gives). Brandbook 06, p.39.
const BOOMERANG_VIEWBOX = "40 68 152 188";
const VOLTA_D = "M75.46,97.59l-3.2-20.13c-.36-2.29-2.22-4.06-4.51-4.29l-1.34-.14c-2.29-.23-4.44,1.12-5.23,3.29-4.23,11.57-12.33,33.72-17.43,47.67-1.59,4.34,1.61,8.97,6.2,8.97,27.22.02,99.34.1,121.04.11,2.6,0,4.76-1.98,5.01-4.59h0c.25-2.61-1.49-4.99-4.04-5.52-15.67-3.22-68.19-14.03-89.98-18.51-3.38-.69-5.97-3.43-6.52-6.86";
const IDA_D = "M92.57,168.94l28.17,11.74c3.83,1.59,5.9,5.81,4.85,9.84-4.81,18.34-12.42,40.08-15.26,50.9-.65,2.47.62,5.05,2.96,6.03l.27.11c2.34.98,5.03.07,6.3-2.14,9.95-17.41,35.51-55.01,48.11-77.05,2.53-4.43-.65-9.98-5.73-9.99-19.58-.03-51.57-.08-67.61-.1-2.41,0-4.48,1.72-4.95,4.1l-.16.83c-.46,2.39.82,4.79,3.05,5.72";
Object.assign(__ds_scope, { BOOMERANG_VIEWBOX, VOLTA_D, IDA_D });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/boomerangPaths.js", error: String((e && e.message) || e) }); }

// components/brand/Boomerang.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The brand's signature shape, taken from the logo icon. Direction carries meaning. */
function Boomerang({
  direction = "ida",
  color = "var(--spl-azul-claro)",
  size = 96,
  rotate = 0,
  opacity = 1,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: __ds_scope.BOOMERANG_VIEWBOX,
    width: size,
    "aria-hidden": "true",
    style: {
      display: "block",
      overflow: "visible",
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
      opacity,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: direction === "ida" ? __ds_scope.IDA_D : __ds_scope.VOLTA_D,
    fill: color
  }));
}
Object.assign(__ds_scope, { Boomerang });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Boomerang.jsx", error: String((e && e.message) || e) }); }

// components/brand/BoomerangMask.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
let uid = 0;

/** Clips an image (or any children) into a boomerang silhouette. */
function BoomerangMask({
  direction = "ida",
  src,
  alt = "",
  width = "100%",
  height = 320,
  children,
  style,
  ...rest
}) {
  const id = React.useMemo(() => `splmask${++uid}`, []);
  const [x, y, w, h] = __ds_scope.BOOMERANG_VIEWBOX.split(" ").map(Number);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      width,
      height,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    viewBox: __ds_scope.BOOMERANG_VIEWBOX,
    width: "0",
    height: "0",
    style: {
      position: "absolute"
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("clipPath", {
    id: id,
    clipPathUnits: "objectBoundingBox",
    transform: `scale(${1 / w},${1 / h}) translate(${-x},${-y})`
  }, /*#__PURE__*/React.createElement("path", {
    d: direction === "ida" ? __ds_scope.IDA_D : __ds_scope.VOLTA_D
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      clipPath: `url(#${id})`,
      overflow: "hidden",
      background: "var(--surface-muted)"
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : children));
}
Object.assign(__ds_scope, { BoomerangMask });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/BoomerangMask.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Generic content surface: white, hairline border, soft navy-tinted shadow, 8px radius. */
function Card({
  tone = "light",
  cut = false,
  interactive = false,
  padding = "var(--space-5)",
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const tones = {
    light: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      color: "var(--text-body)"
    },
    subtle: {
      background: "var(--surface-subtle)",
      border: "1px solid var(--border-subtle)",
      color: "var(--text-body)"
    },
    navy: {
      background: "var(--surface-inverse)",
      border: "1px solid var(--surface-inverse)",
      color: "var(--text-inverse)"
    },
    deep: {
      background: "var(--surface-inverse-deep)",
      border: "1px solid var(--surface-inverse-deep)",
      color: "var(--text-inverse)"
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: "var(--radius-md)",
      padding,
      boxShadow: interactive && hover ? "var(--shadow-md)" : "var(--shadow-sm)",
      transform: interactive && hover ? "translateY(-2px)" : "none",
      transition: "var(--motion-enter)",
      cursor: interactive ? "pointer" : undefined,
      clipPath: cut ? "var(--clip-cut-br)" : undefined,
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Eyebrow + title + optional accent word, the brand's standard section opener. */
function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  tone = "light",
  align = "left",
  style,
  ...rest
}) {
  const inverse = tone === "inverse";
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      maxWidth: "var(--max-prose)",
      textAlign: align,
      marginInline: align === "center" ? "auto" : undefined,
      ...style
    }
  }, rest), eyebrow ? /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: inverse ? "var(--spl-azul-claro)" : "var(--spl-azul-claro)",
      marginBottom: "var(--space-3)"
    }
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--text-h1)",
      fontWeight: "var(--weight-extrabold)",
      letterSpacing: "var(--tracking-display)",
      lineHeight: "1.04",
      color: inverse ? "var(--text-inverse)" : "var(--text-strong)"
    }
  }, title, accent ? /*#__PURE__*/React.createElement(React.Fragment, null, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, accent), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, ".")) : null), description ? /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-4)",
      fontSize: "var(--text-lg)",
      fontWeight: "var(--weight-light)",
      color: inverse ? "rgba(255,255,255,.78)" : "var(--text-muted)"
    }
  }, description) : null);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/core/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A number and its label, set in the brand's high-contrast type pairing. */
function StatBlock({
  value,
  label,
  tone = "navy",
  align = "left",
  style,
  ...rest
}) {
  const colors = {
    navy: "var(--spl-azul-medio)",
    accent: "var(--spl-azul-claro)",
    highlight: "var(--spl-goiaba)",
    inverse: "var(--text-inverse)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-display-3)",
      fontWeight: "var(--weight-extrabold)",
      lineHeight: "var(--leading-display)",
      letterSpacing: "var(--tracking-display)",
      color: colors[tone]
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-2)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-light)",
      color: tone === "inverse" ? "rgba(255,255,255,.75)" : "var(--text-muted)"
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/core/iconPaths.js
try { (() => {
// Outline icon geometry, 24×24 grid, 2px stroke.
// Copied from Lucide (lucide-static@0.544.0, ISC) as the closest match to SPL's
// described icon language — outline only, mixed straight/rounded corners.
// The same files also live in assets/icons/ for non-React use.
// Replace both when SPL's own icon vectors arrive.
const ICON_PATHS = {
  "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /><circle cx=\"12\" cy=\"10\" r=\"3\" />",
  "bed-double": "<path d=\"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8\" /><path d=\"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4\" /><path d=\"M12 4v6\" /><path d=\"M2 18h20\" />",
  "ruler": "<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /><path d=\"m14.5 12.5 2-2\" /><path d=\"m11.5 9.5 2-2\" /><path d=\"m8.5 6.5 2-2\" /><path d=\"m17.5 15.5 2-2\" />",
  "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /><circle cx=\"7\" cy=\"17\" r=\"2\" /><path d=\"M9 17h6\" /><circle cx=\"17\" cy=\"17\" r=\"2\" />",
  "arrow-right": "<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />",
  "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
  "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
  "chevron-down": "<path d=\"m6 9 6 6 6-6\" />",
  "search": "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />",
  "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />",
  "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />",
  "handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /><path d=\"m21 3 1 11h-2\" /><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /><path d=\"M3 4h8\" />",
  "footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\" /><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\" /><path d=\"M16 17h4\" /><path d=\"M4 13h4\" />",
  "smile": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M8 14s1.5 2 4 2 4-2 4-2\" /><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\" /><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\" />",
  "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" />",
  "instagram": "<rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" rx=\"5\" ry=\"5\" /><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\" /><line x1=\"17.5\" x2=\"17.51\" y1=\"6.5\" y2=\"6.5\" />",
  "linkedin": "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z\" /><rect width=\"4\" height=\"12\" x=\"2\" y=\"9\" /><circle cx=\"4\" cy=\"4\" r=\"2\" />",
  "youtube": "<path d=\"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17\" /><path d=\"m10 15 5-3-5-3z\" />",
  "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />",
  "check-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m9 12 2 2 4-4\" />",
  "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />",
  "calendar": "<path d=\"M8 2v4\" /><path d=\"M16 2v4\" /><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /><path d=\"M3 10h18\" />",
  "trending-up": "<path d=\"M16 7h6v6\" /><path d=\"m22 7-8.5 8.5-5-5L2 17\" />",
  "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
  "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />",
  "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /><circle cx=\"12\" cy=\"7\" r=\"4\" />",
  "check": "<path d=\"M20 6 9 17l-5-5\" />",
  "building-2": "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\" /><path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\" /><path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\" /><path d=\"M10 6h4\" /><path d=\"M10 10h4\" /><path d=\"M10 14h4\" /><path d=\"M10 18h4\" />",
  "alert-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />",
  "alert-triangle": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />",
  "log-out": "<path d=\"m16 17 5-5-5-5\" /><path d=\"M21 12H9\" /><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />",
  "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />",
  "receipt": "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\" /><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\" /><path d=\"M12 17.5v-11\" />",
  "folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />",
  "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" />",
  "hard-hat": "<path d=\"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5\" /><path d=\"M14 6a6 6 0 0 1 6 6v3\" /><path d=\"M4 15v-3a6 6 0 0 1 6-6\" /><rect x=\"2\" y=\"15\" width=\"20\" height=\"4\" rx=\"1\" />",
  "camera": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /><circle cx=\"12\" cy=\"13\" r=\"3\" />",
  "help-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\" /><path d=\"M12 17h.01\" />",
  "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />",
  "qr-code": "<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\" /><rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" /><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\" /><path d=\"M21 21v.01\" /><path d=\"M12 7v3a2 2 0 0 1-2 2H7\" /><path d=\"M3 12h.01\" /><path d=\"M12 3h.01\" /><path d=\"M12 16v.01\" /><path d=\"M16 12h1\" /><path d=\"M21 12v.01\" /><path d=\"M12 21v-1\" />",
  "messages-square": "<path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\" /><path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\" />",
  "file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /><path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />",
  "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
  "download": "<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />",
  "trees": "<path d=\"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z\" /><path d=\"M7 16v6\" /><path d=\"M13 19v3\" /><path d=\"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5\" />"
};
const ICON_ALIASES = {
  "circle-check": "check-circle",
  "circle-alert": "alert-circle",
  "triangle-alert": "alert-triangle",
  "circle-help": "help-circle",
  "home": "house",
  "map-pin-house": "map-pin"
};
Object.assign(__ds_scope, { ICON_PATHS, ICON_ALIASES });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/iconPaths.js", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Outline icon, rendered as inline SVG from the local icon registry. */
function Icon({
  name,
  size = 20,
  color = "currentColor",
  strokeWeight = "regular",
  style,
  ...rest
}) {
  const key = __ds_scope.ICON_PATHS[name] ? name : __ds_scope.ICON_ALIASES[name] || name;
  const body = __ds_scope.ICON_PATHS[key];
  if (!body) {
    if (typeof console !== "undefined") console.warn("[SPL Icon] unknown icon:", name);
    return null;
  }
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWeight === "light" ? 1.5 : 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    "data-icon": name,
    style: {
      display: "inline-block",
      flex: "0 0 auto",
      verticalAlign: "middle",
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: body
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const HEIGHT = {
  sm: "var(--control-h-sm)",
  md: "var(--control-h-md)",
  lg: "var(--control-h-lg)"
};
const FONT = {
  sm: "var(--text-sm)",
  md: "var(--text-md)",
  lg: "var(--text-md)"
};
const VARIANTS = {
  primary: {
    background: "var(--action-primary)",
    color: "var(--action-primary-text)",
    border: "1px solid var(--action-primary)"
  },
  secondary: {
    background: "transparent",
    color: "var(--action-secondary-text)",
    border: "1px solid var(--action-primary)"
  },
  accent: {
    background: "var(--action-accent)",
    color: "var(--text-inverse)",
    border: "1px solid var(--action-accent)"
  },
  highlight: {
    background: "var(--action-highlight)",
    color: "var(--spl-azul-escuro)",
    border: "1px solid var(--action-highlight)"
  },
  ghost: {
    background: "transparent",
    color: "var(--action-secondary-text)",
    border: "1px solid transparent"
  },
  inverse: {
    background: "var(--spl-branco)",
    color: "var(--spl-azul-medio)",
    border: "1px solid var(--spl-branco)"
  }
};
const HOVER = {
  primary: {
    background: "var(--action-primary-hover)",
    borderColor: "var(--action-primary-hover)"
  },
  secondary: {
    background: "var(--spl-azul-medio-06)"
  },
  accent: {
    background: "var(--action-accent-hover)",
    borderColor: "var(--action-accent-hover)"
  },
  highlight: {
    background: "var(--action-highlight-hover)",
    borderColor: "var(--action-highlight-hover)"
  },
  ghost: {
    background: "var(--spl-azul-medio-06)"
  },
  inverse: {
    background: "var(--spl-cinza-claro)",
    borderColor: "var(--spl-cinza-claro)"
  }
};

/** The primary call to action. Square-ish, confident, never gradient. */
function Button({
  variant = "primary",
  size = "md",
  icon,
  iconAfter,
  fullWidth,
  disabled,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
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
      ...(disabled ? {
        background: "var(--action-disabled)",
        color: "var(--action-disabled-text)",
        borderColor: "var(--action-disabled)"
      } : null),
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === "sm" ? 16 : 18
  }) : null, children, iconAfter ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconAfter,
    size: size === "sm" ? 16 : 18
  }) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: 36,
  md: 44,
  lg: 56
};

/** Square icon-only control for toolbars and carousels. Always give it an aria-label. */
function IconButton({
  icon,
  size = "md",
  variant = "secondary",
  shape = "square",
  disabled,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const tone = variant === "primary" ? {
    background: "var(--action-primary)",
    color: "var(--text-inverse)",
    border: "1px solid var(--action-primary)"
  } : variant === "inverse" ? {
    background: "rgba(255,255,255,.14)",
    color: "var(--text-inverse)",
    border: "1px solid rgba(255,255,255,.45)"
  } : {
    background: "var(--surface-card)",
    color: "var(--spl-azul-medio)",
    border: "1px solid var(--border-default)"
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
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
      ...(hover && !disabled ? {
        borderColor: "var(--spl-azul-medio)",
        background: variant === "primary" ? "var(--action-primary-hover)" : variant === "inverse" ? "rgba(255,255,255,.26)" : "var(--spl-azul-medio-06)"
      } : null),
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === "sm" ? 16 : 20
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: {
    background: "var(--surface-muted)",
    color: "var(--spl-azul-medio)"
  },
  navy: {
    background: "var(--spl-azul-medio)",
    color: "var(--text-inverse)"
  },
  accent: {
    background: "var(--spl-azul-claro)",
    color: "var(--text-inverse)"
  },
  highlight: {
    background: "var(--spl-goiaba)",
    color: "var(--spl-azul-escuro)"
  },
  outline: {
    background: "transparent",
    color: "var(--spl-azul-medio)",
    border: "1px solid var(--border-default)"
  }
};

/** Small status or attribute label: "Lançamento", "2 Dorms.", "Obras 60%". */
function Tag({
  tone = "neutral",
  icon,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 13
  }) : null, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Centred modal over a navy scrim. */
function Dialog({
  open = true,
  title,
  description,
  footer,
  width = 480,
  onClose,
  children,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "grid",
      placeItems: "center",
      background: "rgba(0,13,53,.55)",
      backdropFilter: "blur(2px)",
      zIndex: 50
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    style: {
      width,
      maxWidth: "92%",
      padding: "var(--space-6)",
      background: "var(--surface-card)",
      borderRadius: "var(--radius-md)",
      boxShadow: "var(--shadow-lg)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("div", null, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: "var(--text-h3)",
      fontWeight: "var(--weight-bold)",
      color: "var(--text-strong)"
    }
  }, title) : null, description ? /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-2)",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)"
    }
  }, description) : null), onClose ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    size: "sm",
    "aria-label": "Fechar",
    onClick: onClose,
    style: {
      marginLeft: "auto"
    }
  }) : null), children ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-5)"
    }
  }, children) : null, footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "var(--space-3)",
      marginTop: "var(--space-6)"
    }
  }, footer) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Construction / step progress. Cyan fill on light grey track. */
function ProgressBar({
  value = 0,
  label,
  showValue = true,
  tone = "accent",
  style,
  ...rest
}) {
  const fill = {
    accent: "var(--spl-azul-claro)",
    navy: "var(--spl-azul-medio)",
    highlight: "var(--spl-goiaba)"
  }[tone];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: style
  }, rest), label || showValue ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "var(--space-2)",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, /*#__PURE__*/React.createElement("span", null, label), showValue ? /*#__PURE__*/React.createElement("span", null, value, "%") : null) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      borderRadius: "var(--radius-pill)",
      background: "var(--surface-muted)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${Math.max(0, Math.min(100, value))}%`,
      height: "100%",
      background: fill,
      borderRadius: "var(--radius-pill)",
      transition: `width var(--dur-slow) var(--ease-out)`
    }
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  info: {
    icon: "info",
    color: "var(--spl-azul-claro)"
  },
  success: {
    icon: "check-circle",
    color: "var(--status-success)"
  },
  warning: {
    icon: "alert-triangle",
    color: "var(--spl-goiaba)"
  },
  danger: {
    icon: "alert-circle",
    color: "var(--status-danger)"
  }
};

/** Inline confirmation strip. Navy panel, coloured icon, no emoji. */
function Toast({
  tone = "info",
  title,
  message,
  onClose,
  style,
  ...rest
}) {
  const t = TONES[tone];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: "var(--space-3)",
      padding: "var(--space-4)",
      background: "var(--surface-inverse-deep)",
      color: "var(--text-inverse)",
      borderRadius: "var(--radius-md)",
      borderLeft: `3px solid ${t.color}`,
      boxShadow: "var(--shadow-md)",
      maxWidth: 420,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 18,
    color: t.color,
    style: {
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("div", null, title ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)"
    }
  }, title) : null, message ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "rgba(255,255,255,.75)",
      marginTop: 2
    }
  }, message) : null), onClose ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14,
    color: "rgba(255,255,255,.6)",
    style: {
      marginLeft: "auto",
      cursor: "pointer"
    },
    onClick: onClose
  }) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Square checkbox, 4px radius, navy when checked. */
function Checkbox({
  label,
  checked,
  defaultChecked,
  disabled,
  onChange,
  style,
  ...rest
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = checked === undefined ? inner : checked;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.55 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: on,
    disabled: disabled,
    onChange: e => {
      if (checked === undefined) setInner(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 20,
      height: 20,
      borderRadius: "var(--radius-sm)",
      background: on ? "var(--spl-azul-medio)" : "var(--surface-card)",
      border: `1px solid ${on ? "var(--spl-azul-medio)" : "var(--border-strong)"}`,
      transition: "var(--motion-hover)"
    }
  }, on ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    color: "var(--spl-branco)"
  }) : null), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)"
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Single-line text field with label, optional icon and hint/error text. */
function Input({
  label,
  hint,
  error,
  icon,
  multiline,
  rows = 4,
  disabled,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const Tag = multiline ? "textarea" : "input";
  const border = error ? "var(--status-danger)" : focus ? "var(--spl-azul-claro)" : "var(--border-default)";
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginBottom: "var(--space-2)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "block"
    }
  }, icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    color: "var(--spl-cinza-escuro)",
    style: {
      position: "absolute",
      left: 14,
      top: multiline ? 15 : "calc(50% - 9px)"
    }
  }) : null, /*#__PURE__*/React.createElement(Tag, _extends({
    rows: multiline ? rows : undefined,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      width: "100%",
      height: multiline ? "auto" : "var(--control-h-md)",
      padding: multiline ? "12px var(--space-4)" : `0 var(--space-4) 0 ${icon ? 42 : 16}px`,
      fontFamily: "var(--font-core)",
      fontSize: "var(--text-md)",
      lineHeight: multiline ? "var(--leading-body)" : undefined,
      color: "var(--text-body)",
      background: disabled ? "var(--surface-subtle)" : "var(--surface-card)",
      border: `1px solid ${border}`,
      borderRadius: "var(--radius-sm)",
      outline: "none",
      boxShadow: focus ? "0 0 0 3px var(--spl-azul-claro-12)" : "none",
      transition: "var(--motion-hover)",
      resize: multiline ? "vertical" : undefined
    }
  }, rest))), error || hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginTop: "var(--space-2)",
      fontSize: "var(--text-xs)",
      color: error ? "var(--status-danger)" : "var(--text-muted)"
    }
  }, error || hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Single choice from a small set. Renders a vertical or inline group. */
function Radio({
  name,
  options = [],
  value,
  defaultValue,
  direction = "column",
  onChange,
  style,
  ...rest
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value === undefined ? inner : value;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "radiogroup",
    style: {
      display: "flex",
      flexDirection: direction,
      gap: direction === "column" ? "var(--space-3)" : "var(--space-5)",
      ...style
    }
  }, rest), options.map(o => {
    const v = typeof o === "string" ? o : o.value;
    const l = typeof o === "string" ? o : o.label;
    const on = current === v;
    return /*#__PURE__*/React.createElement("label", {
      key: v,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-3)",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "radio",
      name: name,
      value: v,
      checked: on,
      onChange: e => {
        if (value === undefined) setInner(v);
        onChange && onChange(e);
      },
      style: {
        position: "absolute",
        opacity: 0,
        width: 0,
        height: 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 20,
        height: 20,
        borderRadius: "var(--radius-pill)",
        border: `1px solid ${on ? "var(--spl-azul-medio)" : "var(--border-strong)"}`,
        transition: "var(--motion-hover)"
      }
    }, on ? /*#__PURE__*/React.createElement("span", {
      style: {
        width: 10,
        height: 10,
        borderRadius: "var(--radius-pill)",
        background: "var(--spl-azul-medio)"
      }
    }) : null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--text-sm)"
      }
    }, l));
  }));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The imóveis finder: a card holding filters plus one primary action. */
function SearchBar({
  placeholder = "O que você está procurando?",
  filters = [],
  action = "Ver todos os imóveis",
  elevated = true,
  onAction,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: "var(--space-3)",
      background: "var(--surface-card)",
      borderRadius: "var(--radius-md)",
      boxShadow: elevated ? "var(--shadow-lg)" : "none",
      border: elevated ? "none" : "1px solid var(--border-subtle)",
      flexWrap: "wrap",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      flex: "1 1 260px",
      minWidth: 200
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "search",
    size: 18,
    color: "var(--spl-cinza-escuro)",
    style: {
      position: "absolute",
      left: 12,
      top: "calc(50% - 9px)"
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: placeholder,
    style: {
      width: "100%",
      height: "var(--control-h-md)",
      padding: "0 12px 0 40px",
      fontFamily: "var(--font-core)",
      fontSize: "var(--text-md)",
      color: "var(--text-body)",
      background: "var(--surface-subtle)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-sm)",
      outline: "none"
    }
  })), filters.map(f => /*#__PURE__*/React.createElement("select", {
    key: f.label,
    style: {
      height: "var(--control-h-md)",
      padding: "0 var(--space-4)",
      appearance: "none",
      fontFamily: "var(--font-core)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-medium)",
      color: "var(--spl-azul-medio)",
      background: "var(--surface-subtle)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-sm)",
      minWidth: 150
    }
  }, /*#__PURE__*/React.createElement("option", null, f.label), (f.options || []).map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o)))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    iconAfter: "arrow-right",
    onClick: onAction
  }, action));
}
Object.assign(__ds_scope, { SearchBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Native select styled to match Input. */
function Select({
  label,
  hint,
  options = [],
  placeholder = "Selecione",
  disabled,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginBottom: "var(--space-2)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    disabled: disabled,
    defaultValue: "",
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      width: "100%",
      height: "var(--control-h-md)",
      padding: "0 42px 0 var(--space-4)",
      appearance: "none",
      fontFamily: "var(--font-core)",
      fontSize: "var(--text-md)",
      color: "var(--text-body)",
      background: disabled ? "var(--surface-subtle)" : "var(--surface-card)",
      border: `1px solid ${focus ? "var(--spl-azul-claro)" : "var(--border-default)"}`,
      borderRadius: "var(--radius-sm)",
      boxShadow: focus ? "0 0 0 3px var(--spl-azul-claro-12)" : "none",
      outline: "none",
      transition: "var(--motion-hover)"
    }
  }, rest), /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => /*#__PURE__*/React.createElement("option", {
    key: typeof o === "string" ? o : o.value,
    value: typeof o === "string" ? o : o.value
  }, typeof o === "string" ? o : o.label))), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    color: "var(--spl-azul-medio)",
    style: {
      position: "absolute",
      right: 14,
      top: "calc(50% - 9px)",
      pointerEvents: "none"
    }
  })), hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      marginTop: "var(--space-2)",
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** On/off toggle. Cyan when on — the brand's "point of light". */
function Switch({
  label,
  checked,
  defaultChecked,
  disabled,
  onChange,
  style,
  ...rest
}) {
  const [inner, setInner] = React.useState(!!defaultChecked);
  const on = checked === undefined ? inner : checked;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.55 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: on,
    disabled: disabled,
    onChange: e => {
      if (checked === undefined) setInner(e.target.checked);
      onChange && onChange(e);
    },
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 44,
      height: 24,
      borderRadius: "var(--radius-pill)",
      background: on ? "var(--spl-azul-claro)" : "var(--spl-cinza-medio)",
      transition: "var(--motion-hover)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: on ? 23 : 3,
      width: 18,
      height: 18,
      borderRadius: "var(--radius-pill)",
      background: "var(--spl-branco)",
      boxShadow: "var(--shadow-sm)",
      transition: `left var(--dur-fast) var(--ease-standard)`
    }
  })), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)"
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Path trail. Last item is the current page and is not a link. */
function Breadcrumb({
  items = [],
  tone = "light",
  style,
  ...rest
}) {
  const inverse = tone === "inverse";
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2)",
      fontSize: "var(--text-xs)",
      ...style
    }
  }, rest), items.map((it, i) => {
    const last = i === items.length - 1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: it
    }, last ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: inverse ? "var(--spl-branco)" : "var(--spl-azul-medio)",
        fontWeight: "var(--weight-semibold)"
      }
    }, it) : /*#__PURE__*/React.createElement("a", {
      href: "#",
      onClick: e => e.preventDefault(),
      style: {
        color: inverse ? "rgba(255,255,255,.7)" : "var(--text-muted)",
        textDecoration: "none"
      }
    }, it), !last ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "chevron-right",
      size: 12,
      color: inverse ? "rgba(255,255,255,.5)" : "var(--spl-cinza-escuro)"
    }) : null);
  }));
}
Object.assign(__ds_scope, { Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Site footer: navy field, white lockup, link columns, payoff line. */
function Footer({
  columns = [],
  payoff = "Respeito pela sua história.",
  assetBase = "assets",
  social = ["instagram", "linkedin", "youtube"],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: "var(--surface-inverse-deep)",
      color: "var(--text-inverse)",
      padding: "var(--space-9) var(--gutter-page-lg) var(--space-6)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: `1.4fr repeat(${Math.max(columns.length, 1)}, 1fr)`,
      gap: "var(--space-7)",
      maxWidth: "var(--max-content)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "white",
    width: 168,
    assetBase: assetBase
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-5)",
      fontSize: "var(--text-h3)",
      fontWeight: "var(--weight-light)",
      lineHeight: "1.2",
      color: "var(--spl-branco)",
      maxWidth: "18ch"
    }
  }, payoff)), columns.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.title
  }, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)",
      marginBottom: "var(--space-4)"
    }
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, c.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: "var(--text-sm)",
      color: "rgba(255,255,255,.72)",
      textDecoration: "none"
    }
  }, l)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)",
      maxWidth: "var(--max-content)",
      margin: "var(--space-8) auto 0",
      paddingTop: "var(--space-5)",
      borderTop: "1px solid rgba(255,255,255,.15)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: "rgba(255,255,255,.55)"
    }
  }, "\xA9 ", new Date().getFullYear(), " SPL Engenharia. Todos os direitos reservados."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      marginLeft: "auto"
    }
  }, social.map(s => /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    key: s,
    name: s,
    size: 18,
    color: "rgba(255,255,255,.72)"
  })))));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Website top navigation: lockup left, links centre-right, portal actions right. */
function NavBar({
  items = [],
  active,
  tone = "light",
  assetBase = "assets",
  cta = "Portal do cliente",
  onNavigate,
  style,
  ...rest
}) {
  const inverse = tone === "inverse";
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-6)",
      height: 88,
      padding: "0 var(--gutter-page-lg)",
      background: inverse ? "transparent" : "var(--surface-card)",
      borderBottom: inverse ? "1px solid rgba(255,255,255,.18)" : "1px solid var(--border-subtle)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: inverse ? "white" : "duotone",
    width: 150,
    assetBase: assetBase
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)",
      marginLeft: "auto"
    }
  }, items.map(it => {
    const label = typeof it === "string" ? it : it.label;
    const on = label === active;
    return /*#__PURE__*/React.createElement("a", {
      key: label,
      href: "#",
      onClick: e => {
        e.preventDefault();
        onNavigate && onNavigate(label);
      },
      style: {
        fontSize: "var(--text-sm)",
        fontWeight: on ? "var(--weight-semibold)" : "var(--weight-medium)",
        color: inverse ? "var(--spl-branco)" : on ? "var(--spl-azul-medio)" : "var(--text-muted)",
        textDecoration: "none",
        paddingBottom: 4,
        borderBottom: on ? "2px solid var(--spl-azul-claro)" : "2px solid transparent",
        transition: "var(--motion-hover)"
      }
    }, label);
  }), cta ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    variant: inverse ? "inverse" : "secondary",
    iconAfter: "lock"
  }, cta) : null));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SidebarNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Portal sidebar: navy panel, white lockup, icon + label rows. */
function SidebarNav({
  items = [],
  active,
  footer,
  assetBase = "assets",
  onNavigate,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("aside", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)",
      width: 260,
      padding: "var(--space-6) var(--space-4)",
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "white",
    width: 140,
    assetBase: assetBase,
    style: {
      margin: "0 var(--space-3) var(--space-7)"
    }
  }), items.map(it => {
    const on = it.label === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.label,
      type: "button",
      onClick: () => onNavigate && onNavigate(it.label),
      style: {
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        width: "100%",
        height: 44,
        padding: "0 var(--space-3)",
        background: on ? "rgba(255,255,255,.12)" : "transparent",
        border: "none",
        borderLeft: `2px solid ${on ? "var(--spl-azul-claro)" : "transparent"}`,
        borderRadius: "var(--radius-sm)",
        fontFamily: "var(--font-core)",
        fontSize: "var(--text-sm)",
        fontWeight: on ? "var(--weight-semibold)" : "var(--weight-regular)",
        color: on ? "var(--spl-branco)" : "rgba(255,255,255,.72)",
        cursor: "pointer",
        textAlign: "left",
        transition: "var(--motion-hover)"
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: 18
    }), it.label);
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, footer));
}
Object.assign(__ds_scope, { SidebarNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SidebarNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Underlined tab set for switching views inside a page. */
function Tabs({
  items = [],
  value,
  defaultValue,
  tone = "light",
  onChange,
  style,
  ...rest
}) {
  const [inner, setInner] = React.useState(defaultValue || (typeof items[0] === "string" ? items[0] : items[0] && items[0].label));
  const current = value === undefined ? inner : value;
  const inverse = tone === "inverse";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: "var(--space-6)",
      borderBottom: `1px solid ${inverse ? "rgba(255,255,255,.2)" : "var(--border-subtle)"}`,
      ...style
    }
  }, rest), items.map(it => {
    const label = typeof it === "string" ? it : it.label;
    const on = label === current;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      type: "button",
      onClick: () => {
        if (value === undefined) setInner(label);
        onChange && onChange(label);
      },
      style: {
        padding: "0 0 var(--space-3)",
        background: "none",
        border: "none",
        borderBottom: `2px solid ${on ? "var(--spl-azul-claro)" : "transparent"}`,
        marginBottom: -1,
        fontFamily: "var(--font-core)",
        fontSize: "var(--text-sm)",
        fontWeight: on ? "var(--weight-semibold)" : "var(--weight-medium)",
        color: inverse ? on ? "var(--spl-branco)" : "rgba(255,255,255,.7)" : on ? "var(--spl-azul-medio)" : "var(--text-muted)",
        cursor: "pointer",
        transition: "var(--motion-hover)"
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/real-estate/ObraTimeline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Vertical construction-stage timeline for the client portal. */
function ObraTimeline({
  steps = [],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("ol", _extends({
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      ...style
    }
  }, rest), steps.map((s, i) => {
    const done = s.state === "done";
    const current = s.state === "current";
    const color = done ? "var(--spl-azul-medio)" : current ? "var(--spl-azul-claro)" : "var(--spl-cinza-medio)";
    return /*#__PURE__*/React.createElement("li", {
      key: s.label,
      style: {
        display: "flex",
        gap: "var(--space-4)",
        paddingBottom: i === steps.length - 1 ? 0 : "var(--space-5)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "grid",
        placeItems: "center",
        width: 26,
        height: 26,
        borderRadius: "var(--radius-pill)",
        background: done || current ? color : "transparent",
        border: `1px solid ${color}`
      }
    }, done ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "check",
      size: 14,
      color: "var(--spl-branco)"
    }) : current ? /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: "var(--radius-pill)",
        background: "var(--spl-branco)"
      }
    }) : null), i === steps.length - 1 ? null : /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        width: 1,
        background: "var(--border-default)",
        marginTop: 4
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: 2
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "var(--text-sm)",
        fontWeight: current ? "var(--weight-semibold)" : "var(--weight-medium)",
        color: done || current ? "var(--spl-azul-medio)" : "var(--text-muted)"
      }
    }, s.label), s.detail ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "var(--text-xs)",
        color: "var(--text-muted)",
        marginTop: 2
      }
    }, s.detail) : null));
  }));
}
Object.assign(__ds_scope, { ObraTimeline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/real-estate/ObraTimeline.jsx", error: String((e && e.message) || e) }); }

// components/real-estate/PropertyCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** An empreendimento in a listing — the brandbook's own card (Botaniq Home, Paulínia, 2 Dorms., Lançamento). */
function PropertyCard({
  name,
  kind,
  city,
  status,
  attributes = [],
  image,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: onClick,
    style: {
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
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 208,
      background: image ? `url(${image}) center/cover` : "var(--surface-muted)"
    }
  }, !image ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "grid",
      placeItems: "center",
      fontSize: "var(--text-xs)",
      color: "var(--spl-cinza-escuro)",
      letterSpacing: "var(--tracking-eyebrow)",
      textTransform: "uppercase"
    }
  }, "Foto do empreendimento") : null, status ? /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    tone: "accent",
    style: {
      position: "absolute",
      top: "var(--space-3)",
      left: "var(--space-3)"
    }
  }, status) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-5)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: "var(--text-h4)",
      fontWeight: "var(--weight-bold)",
      color: "var(--text-strong)",
      lineHeight: 1.15
    }
  }, name), kind ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-light)",
      color: "var(--text-muted)"
    }
  }, kind) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-4)",
      fontSize: "var(--text-sm)",
      color: "var(--text-body)"
    }
  }, city ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-1)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "map-pin",
    size: 15,
    color: "var(--spl-azul-claro)"
  }), city) : null, attributes.map(a => /*#__PURE__*/React.createElement("span", {
    key: a.label,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-1)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: a.icon,
    size: 15,
    color: "var(--spl-azul-claro)"
  }), a.label))), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-1)",
      marginTop: "var(--space-1)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      color: hover ? "var(--spl-azul-medio)" : "var(--spl-azul-claro)"
    }
  }, "Ver empreendimento ", /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 15
  }))));
}
Object.assign(__ds_scope, { PropertyCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/real-estate/PropertyCard.jsx", error: String((e && e.message) || e) }); }

// slides/slides.jsx
try { (() => {
const {
  Logo,
  Boomerang,
  BoomerangMask,
  StatBlock,
  Tag,
  PropertyCard,
  Icon
} = window.SPLEngenhariaDesignSystem_c3487c;
const A = "../assets";
const FRAME = {
  width: 1280,
  height: 720,
  position: "relative",
  overflow: "hidden",
  fontFamily: "var(--font-core)"
};
const PAD = 88;

/** Slide 1 — capa institucional */
function TitleSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...FRAME,
      background: "var(--spl-azul-medio)",
      color: "var(--spl-branco)"
    },
    "data-screen-label": "Capa"
  }, /*#__PURE__*/React.createElement(Boomerang, {
    direction: "volta",
    size: 720,
    color: "rgba(255,255,255,.06)",
    style: {
      position: "absolute",
      right: -140,
      top: -100
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: PAD,
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "white",
    width: 200,
    assetBase: A
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Apresenta\xE7\xE3o institucional \xB7 2026"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: 24,
      fontSize: 108,
      fontWeight: 800,
      lineHeight: .94,
      letterSpacing: "-.03em",
      maxWidth: "16ch"
    }
  }, "Respeito pela", /*#__PURE__*/React.createElement("br", null), "sua ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "hist\xF3ria.")))));
}

/** Slide 2 — abertura de seção */
function SectionSlide({
  number = "01",
  title = "Estratégia",
  text = "É ela que fundamenta toda a construção da marca, sendo o ponto de partida para entender a essência da SPL."
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...FRAME,
      background: "var(--spl-azul-escuro)",
      color: "var(--spl-branco)"
    },
    "data-screen-label": "Se\xE7\xE3o"
  }, /*#__PURE__*/React.createElement(Boomerang, {
    direction: "ida",
    size: 640,
    color: "rgba(20,156,216,.14)",
    style: {
      position: "absolute",
      left: -120,
      bottom: -140
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: PAD,
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      alignItems: "end",
      gap: 64
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 120,
      fontWeight: 800,
      lineHeight: .8,
      color: "var(--spl-azul-claro)",
      letterSpacing: "-.04em"
    }
  }, number), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 28,
      fontSize: 72,
      fontWeight: 800,
      letterSpacing: "-.03em",
      color: "var(--spl-branco)"
    }
  }, title)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 26,
      fontWeight: 300,
      lineHeight: 1.5,
      color: "rgba(255,255,255,.78)",
      paddingBottom: 18
    }
  }, text)));
}

/** Slide 3 — manifesto / citação (brandbook Exemplos p.50-52) */
function ManifestoSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...FRAME,
      background: "var(--spl-branco)"
    },
    "data-screen-label": "Manifesto"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "grid",
      gridTemplateColumns: "1.15fr .85fr"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: PAD,
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Manifesto"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 22,
      fontSize: 84,
      fontWeight: 800,
      lineHeight: .96,
      letterSpacing: "-.03em",
      color: "var(--spl-azul-escuro)"
    }
  }, "O movimento", /*#__PURE__*/React.createElement("br", null), "que ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "transforma.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 40,
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      fontWeight: 300,
      lineHeight: 1.55,
      color: "var(--text-body)"
    }
  }, "A gente sempre diz que \xE9 o movimento que transforma. \xC9 ele que \xE9 capaz de realizar sonhos e mudar de verdade a vida de algu\xE9m."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      fontWeight: 300,
      lineHeight: 1.55,
      color: "var(--text-body)"
    }
  }, "Na SPL, o movimento \xE9 sempre na mesma dire\xE7\xE3o. Olhamos pra frente e acreditamos em um futuro cada vez melhor.")), /*#__PURE__*/React.createElement(Logo, {
    variant: "duotone",
    width: 150,
    assetBase: A,
    style: {
      marginTop: 56
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "var(--surface-muted)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-cinza-escuro)"
    }
  }, "Foto consumidor"), /*#__PURE__*/React.createElement(Boomerang, {
    direction: "volta",
    size: 300,
    color: "var(--spl-goiaba)",
    style: {
      position: "absolute",
      left: -80,
      bottom: 70
    }
  }))));
}

/** Slide 4 — números */
function StatsSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...FRAME,
      background: "var(--surface-subtle)"
    },
    "data-screen-label": "N\xFAmeros"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: PAD,
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "A SPL em n\xFAmeros"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 20,
      fontSize: 60,
      fontWeight: 800,
      letterSpacing: "-.03em",
      color: "var(--spl-azul-escuro)",
      maxWidth: "24ch"
    }
  }, "Um passo de cada vez, sempre do ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "nosso tamanho.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 32,
      marginTop: "auto",
      paddingTop: 48,
      borderTop: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "+40",
    label: "anos de hist\xF3ria"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "12",
    label: "empreendimentos entregues",
    tone: "accent"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "2.400",
    label: "fam\xEDlias atendidas"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "98%",
    label: "entregas no prazo",
    tone: "accent"
  })), /*#__PURE__*/React.createElement(Logo, {
    variant: "duotone",
    width: 140,
    assetBase: A,
    style: {
      marginTop: 44
    }
  })));
}

/** Slide 5 — produto / empreendimentos */
function ProductSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...FRAME,
      background: "var(--spl-branco)"
    },
    "data-screen-label": "Empreendimentos"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: PAD,
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Nossos im\xF3veis"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 18,
      fontSize: 60,
      fontWeight: 800,
      letterSpacing: "-.03em",
      color: "var(--spl-azul-escuro)"
    }
  }, "Produtos nos quais voc\xEA pode ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "confiar."))), /*#__PURE__*/React.createElement(Logo, {
    variant: "duotone",
    width: 140,
    assetBase: A,
    style: {
      marginLeft: "auto"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 28,
      marginTop: 52
    }
  }, /*#__PURE__*/React.createElement(PropertyCard, {
    name: "Botaniq",
    kind: "Home",
    city: "Paul\xEDnia",
    status: "Lan\xE7amento",
    attributes: [{
      icon: "bed-double",
      label: "2 Dorms."
    }]
  }), /*#__PURE__*/React.createElement(PropertyCard, {
    name: "Reserva SPL",
    kind: "Residencial",
    city: "Campinas",
    status: "Em obras",
    attributes: [{
      icon: "bed-double",
      label: "3 Dorms."
    }]
  }), /*#__PURE__*/React.createElement(PropertyCard, {
    name: "Alto da Mata",
    kind: "Residencial",
    city: "Paul\xEDnia",
    status: "Entregue",
    attributes: [{
      icon: "ruler",
      label: "92 m²"
    }]
  }))));
}

/** Slide 6 — atributos da marca */
function AttributesSlide() {
  const items = [["smile", "Bem humorada", "Tudo fica mais fácil quando a gente tá de bom humor."], ["handshake", "Do bem", "Tudo que a gente se propõe, a gente faz bem feito."], ["footprints", "Pé no chão", "Os pés sempre firmes no chão para dar o próximo salto."], ["shield-check", "Comprometida", "A gente tem um compromisso com quem confia na gente."]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...FRAME,
      background: "var(--spl-azul-medio)",
      color: "var(--spl-branco)"
    },
    "data-screen-label": "Atributos"
  }, /*#__PURE__*/React.createElement(Boomerang, {
    direction: "ida",
    size: 520,
    color: "rgba(255,255,255,.06)",
    style: {
      position: "absolute",
      right: -80,
      bottom: -120
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: PAD,
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Atributos da marca"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 18,
      fontSize: 60,
      fontWeight: 800,
      letterSpacing: "-.03em",
      maxWidth: "22ch"
    }
  }, "Seriedade n\xE3o tem nada a ver com ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "falta de sorriso.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 32,
      marginTop: "auto"
    }
  }, items.map(([icon, t, s]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      paddingTop: 24,
      borderTop: "2px solid var(--spl-azul-claro)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 30,
    color: "var(--spl-azul-claro)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-.02em"
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 8,
      fontSize: 17,
      fontWeight: 300,
      lineHeight: 1.5,
      color: "rgba(255,255,255,.75)"
    }
  }, s))))));
}

/** Slide 7 — encerramento */
function ClosingSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...FRAME,
      background: "var(--spl-azul-escuro)",
      color: "var(--spl-branco)"
    },
    "data-screen-label": "Encerramento"
  }, /*#__PURE__*/React.createElement(Boomerang, {
    direction: "volta",
    size: 860,
    color: "rgba(20,156,216,.10)",
    style: {
      position: "absolute",
      left: -180,
      top: -160
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: PAD,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "white",
    width: 240,
    assetBase: A
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 48,
      fontSize: 88,
      fontWeight: 800,
      lineHeight: .96,
      letterSpacing: "-.03em",
      maxWidth: "18ch"
    }
  }, "SPL Engenharia.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Respeito pela sua hist\xF3ria.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 40,
      marginTop: 56,
      fontSize: 18,
      color: "rgba(255,255,255,.72)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "spl.com.br"), /*#__PURE__*/React.createElement("span", null, "(19) 3874-0000"), /*#__PURE__*/React.createElement("span", null, "Paul\xEDnia \xB7 SP"))));
}
Object.assign(window, {
  TitleSlide,
  SectionSlide,
  ManifestoSlide,
  StatsSlide,
  ProductSlide,
  AttributesSlide,
  ClosingSlide
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/slides.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Dashboard.jsx
try { (() => {
const {
  Card,
  Tag,
  Icon,
  Button,
  ProgressBar,
  ObraTimeline,
  StatBlock,
  Tabs
} = window.SPLEngenhariaDesignSystem_c3487c;
function DashboardScreen({
  go
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "navy",
    cut: true,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tag, {
    tone: "accent"
  }, "Em obras"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: "var(--space-3)",
      color: "var(--spl-branco)"
    }
  }, "Botaniq Home \xB7 Torre 2, ap. 74"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-5)",
      marginTop: "var(--space-3)",
      fontSize: "var(--text-sm)",
      color: "rgba(255,255,255,.78)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 15
  }), "Paul\xEDnia \xB7 SP"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "key-round",
    size: 15
  }), "Entrega prevista 2027"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      width: 260
    }
  }, /*#__PURE__*/React.createElement(ProgressBar, {
    label: "Andamento da obra",
    value: 62
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "var(--space-4)"
    }
  }, [["Próxima parcela", "10/09", "receipt"], ["Saldo devedor", "R$ 184.500", "wallet"], ["Parcelas pagas", "18 de 60", "check-circle"], ["Documentos", "7 arquivos", "folder"]].map(([label, value, icon]) => /*#__PURE__*/React.createElement(Card, {
    key: label
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 20,
    color: "var(--spl-azul-claro)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-3)",
      fontSize: "var(--text-h3)",
      fontWeight: "var(--weight-extrabold)",
      color: "var(--spl-azul-medio)",
      letterSpacing: "-.02em"
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.3fr 1fr",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("h4", null, "Andamento da obra"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "ghost",
    iconAfter: "arrow-right",
    style: {
      marginLeft: "auto"
    }
  }, "Ver fotos")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(ObraTimeline, {
    steps: [{
      label: "Fundação",
      state: "done",
      detail: "Concluída em 03/2025"
    }, {
      label: "Estrutura",
      state: "current",
      detail: "62% concluído · atualizado em 08/2026"
    }, {
      label: "Acabamento",
      state: "todo"
    }, {
      label: "Vistoria e entrega",
      state: "todo",
      detail: "Previsão 2027"
    }]
  }))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("h4", null, "Avisos"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      marginTop: "var(--space-5)"
    }
  }, [["Nova atualização de obra", "Fotos de agosto disponíveis", "camera"], ["Boleto de setembro", "Vence em 10/09", "receipt"], ["Assembleia de condôminos", "12/09 às 19h, online", "users"]].map(([t, s, icon]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      gap: "var(--space-3)",
      paddingBottom: "var(--space-4)",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 18,
    color: "var(--spl-azul-claro)",
    style: {
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, s))))), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    fullWidth: true,
    style: {
      marginTop: "var(--space-2)"
    },
    onClick: () => go("Pagamentos")
  }, "Ir para pagamentos"))));
}
window.DashboardScreen = DashboardScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Dashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Documents.jsx
try { (() => {
const {
  Card,
  Button,
  Icon,
  Input,
  Tag
} = window.SPLEngenhariaDesignSystem_c3487c;
const FILES = [{
  name: "Contrato de compra e venda",
  kind: "PDF · 2,4 MB",
  date: "12/03/2025",
  tag: "Contrato"
}, {
  name: "Memorial descritivo",
  kind: "PDF · 1,1 MB",
  date: "12/03/2025",
  tag: "Projeto"
}, {
  name: "Planta do ap. 74",
  kind: "PDF · 780 KB",
  date: "12/03/2025",
  tag: "Projeto"
}, {
  name: "Cronograma de obra 2026",
  kind: "PDF · 320 KB",
  date: "02/2026",
  tag: "Obra"
}, {
  name: "Informe de rendimentos 2025",
  kind: "PDF · 210 KB",
  date: "01/2026",
  tag: "Financeiro"
}];
function DocumentsScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "Documentos"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, "Tudo que a gente assinou junto, guardado com respeito.")), /*#__PURE__*/React.createElement(Input, {
    icon: "search",
    placeholder: "Buscar documento",
    style: {
      width: 260,
      marginLeft: "auto"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(2,1fr)",
      gap: "var(--space-4)"
    }
  }, FILES.map(d => /*#__PURE__*/React.createElement(Card, {
    key: d.name,
    interactive: true,
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      width: 44,
      height: 44,
      borderRadius: "var(--radius-sm)",
      background: "var(--spl-azul-medio-06)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "file-text",
    size: 20,
    color: "var(--spl-azul-medio)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, d.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, d.kind, " \xB7 ", d.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "outline"
  }, d.tag), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "ghost",
    icon: "download"
  }, "Baixar"))))));
}
window.DocumentsScreen = DocumentsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Documents.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Login.jsx
try { (() => {
const {
  Logo,
  Boomerang,
  Input,
  Button,
  Checkbox
} = window.SPLEngenhariaDesignSystem_c3487c;
function LoginScreen({
  onEnter
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.1fr .9fr",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "var(--spl-azul-medio)",
      color: "var(--text-inverse)",
      padding: "var(--space-8)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement(Boomerang, {
    direction: "volta",
    size: 460,
    color: "rgba(255,255,255,.07)",
    style: {
      position: "absolute",
      right: -80,
      bottom: -60
    }
  }), /*#__PURE__*/React.createElement(Logo, {
    variant: "white",
    width: 168,
    assetBase: "../../assets"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-display-3)",
      fontWeight: "var(--weight-extrabold)",
      lineHeight: "var(--leading-display)",
      letterSpacing: "var(--tracking-display)",
      color: "var(--spl-branco)",
      maxWidth: "18ch"
    }
  }, "Respeito pela sua ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "conquista.")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-5)",
      maxWidth: "38ch",
      fontSize: "var(--text-md)",
      fontWeight: "var(--weight-light)",
      color: "rgba(255,255,255,.78)"
    }
  }, "Acompanhe a obra, seus boletos e documentos do seu im\xF3vel em um s\xF3 lugar."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      padding: "var(--space-7)",
      background: "var(--surface-page)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 360
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Portal do cliente"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: "var(--space-3)"
    }
  }, "Entrar na sua conta"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      marginTop: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "CPF ou e-mail",
    icon: "user",
    placeholder: "000.000.000-00",
    defaultValue: "maria.souza@email.com"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Senha",
    icon: "lock",
    type: "password",
    defaultValue: "123456"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: "Lembrar de mim",
    defaultChecked: true
  }), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: "var(--text-sm)"
    }
  }, "Esqueci minha senha")), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    iconAfter: "arrow-right",
    onClick: onEnter
  }, "Entrar"), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    variant: "secondary",
    onClick: onEnter
  }, "Primeiro acesso")))));
}
window.LoginScreen = LoginScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Login.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Payments.jsx
try { (() => {
const {
  Card,
  Tag,
  Button,
  Icon,
  Toast,
  Select
} = window.SPLEngenhariaDesignSystem_c3487c;
const ROWS = [{
  n: "Parcela 19/60",
  due: "10/09/2026",
  value: "R$ 3.078,40",
  state: "Em aberto"
}, {
  n: "Parcela 18/60",
  due: "10/08/2026",
  value: "R$ 3.078,40",
  state: "Pago"
}, {
  n: "Parcela 17/60",
  due: "10/07/2026",
  value: "R$ 3.041,10",
  state: "Pago"
}, {
  n: "Parcela 16/60",
  due: "10/06/2026",
  value: "R$ 3.041,10",
  state: "Pago"
}];
function PaymentsScreen() {
  const [toast, setToast] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "Pagamentos"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, "Botaniq Home \xB7 Torre 2, ap. 74")), /*#__PURE__*/React.createElement(Select, {
    options: ["2026", "2025"],
    placeholder: "2026",
    style: {
      width: 140,
      marginLeft: "auto"
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "download"
  }, "Extrato")), /*#__PURE__*/React.createElement(Card, {
    padding: "0",
    style: {
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1fr auto",
      padding: "var(--space-4) var(--space-5)",
      background: "var(--surface-subtle)",
      borderBottom: "1px solid var(--border-subtle)",
      fontSize: "var(--text-xs)",
      letterSpacing: "var(--tracking-eyebrow)",
      textTransform: "uppercase",
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Parcela"), /*#__PURE__*/React.createElement("span", null, "Vencimento"), /*#__PURE__*/React.createElement("span", null, "Valor"), /*#__PURE__*/React.createElement("span", null, "Situa\xE7\xE3o"), /*#__PURE__*/React.createElement("span", null)), ROWS.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: r.n,
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1fr auto",
      alignItems: "center",
      padding: "var(--space-4) var(--space-5)",
      borderBottom: i === ROWS.length - 1 ? "none" : "1px solid var(--border-subtle)",
      fontSize: "var(--text-sm)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, r.n), /*#__PURE__*/React.createElement("span", null, r.due), /*#__PURE__*/React.createElement("span", null, r.value), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Tag, {
    tone: r.state === "Pago" ? "outline" : "highlight"
  }, r.state)), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: r.state === "Pago" ? "ghost" : "primary",
    icon: r.state === "Pago" ? "file-text" : "download",
    onClick: () => setToast(true)
  }, r.state === "Pago" ? "Recibo" : "Boleto")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "subtle",
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "qr-code",
    size: 28,
    color: "var(--spl-azul-medio)"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, "Pagar por Pix"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, "Baixa em at\xE9 1 hora \xFAtil.")), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    style: {
      marginLeft: "auto"
    }
  }, "Gerar Pix")), /*#__PURE__*/React.createElement(Card, {
    tone: "subtle",
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "messages-square",
    size: 28,
    color: "var(--spl-azul-medio)"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, "D\xFAvida em uma parcela?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, "Olho no olho, sempre. Fale com a gente.")), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    style: {
      marginLeft: "auto"
    }
  }, "Abrir chamado"))), toast ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      right: 24,
      bottom: 24,
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    title: "Boleto baixado",
    message: "Parcela 19/60 \xB7 vencimento 10/09.",
    onClose: () => setToast(false)
  })) : null);
}
window.PaymentsScreen = PaymentsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Payments.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Portal.jsx
try { (() => {
const {
  SidebarNav,
  Icon,
  IconButton,
  Logo,
  Switch
} = window.SPLEngenhariaDesignSystem_c3487c;
const ITEMS = [{
  label: "Meu imóvel",
  icon: "building-2"
}, {
  label: "Pagamentos",
  icon: "receipt"
}, {
  label: "Documentos",
  icon: "folder"
}, {
  label: "Obras",
  icon: "hard-hat"
}, {
  label: "Atendimento",
  icon: "messages-square"
}];
function Portal() {
  const [logged, setLogged] = React.useState(false);
  const [screen, setScreen] = React.useState("Meu imóvel");
  if (!logged) return /*#__PURE__*/React.createElement(LoginScreen, {
    onEnter: () => setLogged(true)
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement(SidebarNav, {
    items: ITEMS,
    active: screen,
    assetBase: "../../assets",
    onNavigate: setScreen,
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "var(--space-3)",
        borderTop: "1px solid rgba(255,255,255,.15)"
      }
    }, /*#__PURE__*/React.createElement(Switch, {
      label: "Avisos por WhatsApp",
      defaultChecked: true,
      style: {
        color: "rgba(255,255,255,.72)"
      }
    }), /*#__PURE__*/React.createElement("button", {
      onClick: () => setLogged(false),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginTop: 14,
        background: "none",
        border: "none",
        color: "rgba(255,255,255,.6)",
        fontSize: "var(--text-sm)",
        fontFamily: "var(--font-core)",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "log-out",
      size: 16
    }), "Sair"))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)",
      height: 76,
      padding: "0 var(--space-7)",
      background: "var(--surface-card)",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Portal do cliente"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-md)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, "Ol\xE1, Maria")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "bell",
    "aria-label": "Avisos"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "help-circle",
    "aria-label": "Ajuda"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      width: 40,
      height: 40,
      borderRadius: "var(--radius-pill)",
      background: "var(--spl-azul-medio)",
      color: "#fff",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-sm)"
    }
  }, "MS"))), /*#__PURE__*/React.createElement("main", {
    style: {
      padding: "var(--space-6) var(--space-7) var(--space-8)"
    }
  }, screen === "Pagamentos" ? /*#__PURE__*/React.createElement(PaymentsScreen, null) : screen === "Documentos" ? /*#__PURE__*/React.createElement(DocumentsScreen, null) : /*#__PURE__*/React.createElement(DashboardScreen, {
    go: setScreen
  }))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(Portal, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Portal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Detail.jsx
try { (() => {
const {
  Breadcrumb,
  Tabs,
  Tag,
  Button,
  Card,
  Icon,
  ProgressBar,
  ObraTimeline,
  Input,
  SectionHeading,
  BoomerangMask,
  Dialog,
  Toast
} = window.SPLEngenhariaDesignSystem_c3487c;
function DetailScreen({
  property,
  go
}) {
  const p = property || PROPERTIES[0];
  const [tab, setTab] = React.useState("Visão geral");
  const [modal, setModal] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("main", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 380,
      background: "var(--surface-muted)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-cinza-escuro)"
    }
  }, "Foto do empreendimento"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--scrim-bottom)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "50%",
      transform: "translateX(-50%)",
      bottom: 32,
      width: "100%",
      maxWidth: "var(--max-content)",
      padding: "0 var(--gutter-page)"
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: ["Home", "Nossos imóveis", p.name + " " + (p.kind || "")],
    tone: "inverse"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: "var(--space-5)",
      marginTop: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tag, {
    tone: "accent"
  }, p.status), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: "var(--space-3)",
      fontSize: "var(--text-h1)",
      fontWeight: "var(--weight-extrabold)",
      letterSpacing: "var(--tracking-display)",
      color: "var(--spl-branco)"
    }
  }, p.name, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--weight-light)"
    }
  }, p.kind)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-5)",
      marginTop: "var(--space-3)",
      color: "rgba(255,255,255,.85)",
      fontSize: "var(--text-sm)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 16
  }), p.city), (p.attributes || []).map(a => /*#__PURE__*/React.createElement("span", {
    key: a.label,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: a.icon,
    size: 16
  }), a.label)))), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    icon: "calendar",
    style: {
      marginLeft: "auto"
    },
    onClick: () => setModal(true)
  }, "Agendar visita")))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "var(--space-6) var(--gutter-page) var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: ["Visão geral", "Obras", "Plantas", "Localização"],
    value: tab,
    onChange: setTab
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.6fr 1fr",
      gap: "var(--space-7)",
      marginTop: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", null, tab === "Obras" ? /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(ProgressBar, {
    label: "Andamento geral da obra",
    value: 62
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(ObraTimeline, {
    steps: [{
      label: "Fundação",
      state: "done",
      detail: "Concluída em 03/2025"
    }, {
      label: "Estrutura",
      state: "current",
      detail: "62% concluído"
    }, {
      label: "Acabamento",
      state: "todo"
    }, {
      label: "Entrega",
      state: "todo",
      detail: "Previsão 2027"
    }]
  }))) : tab === "Plantas" ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-4)"
    }
  }, ["Planta 2 dorms. · 58 m²", "Planta 2 dorms. + suíte · 64 m²"].map(t => /*#__PURE__*/React.createElement(Card, {
    key: t,
    tone: "subtle",
    style: {
      display: "grid",
      placeItems: "center",
      height: 220
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-cinza-escuro)"
    }
  }, t)))) : tab === "Localização" ? /*#__PURE__*/React.createElement(Card, {
    tone: "subtle",
    style: {
      display: "grid",
      placeItems: "center",
      height: 300
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-cinza-escuro)"
    }
  }, "Mapa \xB7 ", p.city)) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    title: "Um lugar para chamar de",
    accent: "seu",
    description: "Quem compra um SPL compra muito mais do que um sonho. Compra um lugar que \xE9 s\xEDmbolo de toda a sua trajet\xF3ria."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(2,1fr)",
      gap: "var(--space-4)",
      marginTop: "var(--space-6)"
    }
  }, [["ruler", "58 a 64 m² de área privativa"], ["bed-double", "2 dormitórios, opção com suíte"], ["car", "1 vaga de garagem coberta"], ["trees", "Área de lazer com praça central"]].map(([icon, text]) => /*#__PURE__*/React.createElement("div", {
    key: text,
    style: {
      display: "flex",
      gap: "var(--space-3)",
      alignItems: "center",
      fontSize: "var(--text-sm)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 20,
    color: "var(--spl-azul-claro)"
  }), text))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(BoomerangMask, {
    direction: "ida",
    height: 260
  })))), /*#__PURE__*/React.createElement(Card, {
    style: {
      alignSelf: "start",
      position: "sticky",
      top: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Fale com um consultor"), /*#__PURE__*/React.createElement("h4", {
    style: {
      marginTop: "var(--space-3)"
    }
  }, "Quer conhecer o ", p.name, "?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      marginTop: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Nome",
    placeholder: "Seu nome"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Telefone",
    placeholder: "(19) 90000-0000"
  }), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    iconAfter: "arrow-right",
    onClick: () => setSent(true)
  }, "Quero saber mais")), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    title: "Recebemos seu contato",
    message: "Um consultor fala com voc\xEA em at\xE9 1 dia \xFAtil.",
    onClose: () => setSent(false)
  })) : null))), /*#__PURE__*/React.createElement(Dialog, {
    open: modal,
    title: "Agendar visita",
    description: "Escolha um horário para conhecer o " + p.name + ".",
    onClose: () => setModal(false),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: () => setModal(false)
    }, "Cancelar"), /*#__PURE__*/React.createElement(Button, {
      onClick: () => {
        setModal(false);
        setSent(true);
      }
    }, "Confirmar"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Data",
    placeholder: "00/00/0000"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Hor\xE1rio",
    placeholder: "14:00"
  }))));
}
window.DetailScreen = DetailScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Detail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionHeading,
  Button,
  Card,
  StatBlock,
  Tag,
  Icon,
  Boomerang,
  BoomerangMask,
  SearchBar,
  PropertyCard
} = window.SPLEngenhariaDesignSystem_c3487c;
function Hero({
  onSearch
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      background: "var(--spl-azul-medio)",
      overflow: "hidden",
      paddingTop: 88,
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement(Boomerang, {
    direction: "volta",
    size: 520,
    color: "rgba(255,255,255,.06)",
    style: {
      position: "absolute",
      right: -60,
      top: -40
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "72px var(--gutter-page) 0",
      display: "grid",
      gridTemplateColumns: "1.05fr .95fr",
      gap: "var(--space-8)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Encontre seu im\xF3vel r\xE1pido e f\xE1cil"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: "var(--space-4)",
      fontSize: "var(--text-display-2)",
      fontWeight: "var(--weight-extrabold)",
      lineHeight: "var(--leading-display)",
      letterSpacing: "var(--tracking-display)",
      color: "var(--spl-branco)"
    }
  }, "Respeito pela", /*#__PURE__*/React.createElement("br", null), "sua ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "hist\xF3ria.")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-5)",
      maxWidth: "42ch",
      fontSize: "var(--text-lg)",
      fontWeight: "var(--weight-light)",
      color: "rgba(255,255,255,.8)"
    }
  }, "Produtos e servi\xE7os imobili\xE1rios nos quais voc\xEA pode confiar. Um passo de cada vez, sempre do nosso tamanho."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      marginTop: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    iconAfter: "arrow-right",
    onClick: onSearch
  }, "Ver todos os im\xF3veis"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    style: {
      color: "var(--spl-branco)",
      borderColor: "rgba(255,255,255,.4)"
    }
  }, "Nossa hist\xF3ria"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(BoomerangMask, {
    direction: "ida",
    height: 340
  }), /*#__PURE__*/React.createElement(Card, {
    style: {
      position: "absolute",
      left: -24,
      bottom: -28,
      width: 260
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "accent"
  }, "Lan\xE7amento"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-3)",
      fontSize: "var(--text-h4)",
      fontWeight: "var(--weight-bold)",
      color: "var(--text-strong)"
    }
  }, "Botaniq Home"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)",
      marginTop: "var(--space-2)",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 14,
    color: "var(--spl-azul-claro)"
  }), "Paul\xEDnia"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bed-double",
    size: 14,
    color: "var(--spl-azul-claro)"
  }), "2 Dorms."))))));
}
function HomeScreen({
  go
}) {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    onSearch: () => go("Nossos imóveis")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--max-content)",
      margin: "-44px auto 0",
      padding: "0 var(--gutter-page)",
      position: "relative",
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(SearchBar, {
    filters: [{
      label: "Selecione cidade",
      options: ["Paulínia", "Campinas", "Sumaré"]
    }, {
      label: "Status",
      options: ["Lançamento", "Em obras", "Entregue"]
    }],
    onAction: () => go("Nossos imóveis")
  })), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "var(--space-9) var(--gutter-page)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Nossos im\xF3veis",
    title: "O movimento que",
    accent: "transforma",
    description: "Projetos pensados para entregar a melhor qualidade poss\xEDvel, respeitando a hist\xF3ria de quem vai morar."
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    iconAfter: "arrow-right",
    style: {
      marginLeft: "auto",
      flex: "0 0 auto"
    },
    onClick: () => go("Nossos imóveis")
  }, "Ver todos")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: "var(--space-5)",
      marginTop: "var(--space-7)"
    }
  }, PROPERTIES.slice(0, 3).map(p => /*#__PURE__*/React.createElement(PropertyCard, _extends({
    key: p.name
  }, p, {
    onClick: () => go("detail", p)
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-inverse-deep)",
      color: "var(--text-inverse)",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(Boomerang, {
    direction: "ida",
    size: 420,
    color: "rgba(20,156,216,.12)",
    style: {
      position: "absolute",
      left: -80,
      bottom: -80
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "var(--space-9) var(--gutter-page)",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-8)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Institucional",
    tone: "inverse",
    title: "A gente tem um compromisso com quem",
    accent: "confia na gente",
    description: "Sinceridade, honestidade e olho no olho. Foi assim que chegamos at\xE9 aqui e n\xE3o vamos abrir m\xE3o disso."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "+40",
    label: "anos de hist\xF3ria",
    tone: "inverse"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "12",
    label: "empreendimentos entregues",
    tone: "inverse"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "2.400",
    label: "fam\xEDlias atendidas",
    tone: "inverse"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "3",
    label: "cidades na regi\xE3o de Campinas",
    tone: "inverse"
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "var(--space-9) var(--gutter-page)",
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "var(--space-5)"
    }
  }, [{
    icon: "handshake",
    title: "Do bem",
    text: "Tudo que a gente se propõe, a gente faz bem feito."
  }, {
    icon: "footprints",
    title: "Pé no chão",
    text: "Os pés sempre firmes no chão para dar o próximo salto."
  }, {
    icon: "smile",
    title: "Bem humorada",
    text: "Tudo fica mais fácil quando a gente tá de bom humor."
  }, {
    icon: "shield-check",
    title: "Comprometida",
    text: "A gente tem um compromisso com quem confia na gente."
  }].map(a => /*#__PURE__*/React.createElement(Card, {
    key: a.title,
    tone: "subtle"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: a.icon,
    size: 26,
    color: "var(--spl-azul-claro)"
  }), /*#__PURE__*/React.createElement("h4", {
    style: {
      marginTop: "var(--space-4)"
    }
  }, a.title), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-2)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-light)",
      color: "var(--text-muted)"
    }
  }, a.text)))));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Institucional.jsx
try { (() => {
const {
  SectionHeading,
  StatBlock,
  Card,
  Boomerang,
  BoomerangMask,
  Icon,
  Button
} = window.SPLEngenhariaDesignSystem_c3487c;
function InstitucionalScreen() {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      background: "var(--spl-azul-medio)",
      color: "var(--text-inverse)",
      overflow: "hidden",
      paddingTop: 88
    }
  }, /*#__PURE__*/React.createElement(Boomerang, {
    direction: "volta",
    size: 480,
    color: "rgba(255,255,255,.07)",
    style: {
      position: "absolute",
      right: -40,
      top: -60
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "var(--space-9) var(--gutter-page)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "spl-eyebrow",
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "Manifesto"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: "var(--space-4)",
      maxWidth: "22ch",
      fontSize: "var(--text-display-2)",
      fontWeight: "var(--weight-extrabold)",
      lineHeight: "var(--leading-display)",
      letterSpacing: "var(--tracking-display)"
    }
  }, "O movimento que ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--spl-azul-claro)"
    }
  }, "transforma.")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: "var(--space-6)",
      maxWidth: "56ch",
      fontSize: "var(--text-lg)",
      fontWeight: "var(--weight-light)",
      color: "rgba(255,255,255,.8)"
    }
  }, "A gente sempre diz que \xE9 o movimento que transforma. \xC9 ele que \xE9 capaz de realizar sonhos e mudar de verdade a vida de algu\xE9m. Na SPL, o movimento \xE9 sempre na mesma dire\xE7\xE3o."))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "var(--space-9) var(--gutter-page)",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-8)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(BoomerangMask, {
    direction: "volta",
    height: 360
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Plataforma do respeito",
    title: "Respeito pela sua",
    accent: "hist\xF3ria",
    description: "Marca com um posicionamento propriet\xE1rio: promessa, vis\xE3o de futuro e comprometimento."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      marginTop: "var(--space-6)"
    }
  }, [["Respeito pela sua história", "Promessa · visão de futuro · comprometimento"], ["Respeito pelas pessoas", "Cultura · time · marca empregadora"], ["Respeito pela sua conquista", "Produto · qualidade · entrega no prazo"]].map(([t, s]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: "flex-start",
      paddingBottom: "var(--space-4)",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 18,
    color: "var(--spl-azul-claro)",
    style: {
      marginTop: 3
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: "var(--weight-semibold)",
      color: "var(--spl-azul-medio)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)"
    }
  }, s))))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "var(--space-9) var(--gutter-page)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Fa\xE7a parte",
    title: "Vem construir com a",
    accent: "gente",
    align: "center",
    style: {
      textAlign: "center",
      marginInline: "auto"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "var(--space-5)",
      marginTop: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "+40",
    label: "anos de hist\xF3ria",
    align: "center"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "12",
    label: "empreendimentos entregues",
    align: "center",
    tone: "accent"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "2.400",
    label: "fam\xEDlias atendidas",
    align: "center"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "98%",
    label: "entregas no prazo",
    align: "center",
    tone: "accent"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginTop: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    iconAfter: "arrow-right"
  }, "Ver vagas abertas")))));
}
window.InstitucionalScreen = InstitucionalScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Institucional.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Listing.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionHeading,
  PropertyCard,
  Select,
  Input,
  Tag,
  Breadcrumb,
  Button
} = window.SPLEngenhariaDesignSystem_c3487c;
function ListingScreen({
  go
}) {
  const [status, setStatus] = React.useState("Todos");
  const list = status === "Todos" ? PROPERTIES : PROPERTIES.filter(p => p.status === status);
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: "var(--max-content)",
      margin: "0 auto",
      padding: "var(--space-7) var(--gutter-page) var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: ["Home", "Nossos imóveis"]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Nossos im\xF3veis",
    title: "Encontre seu im\xF3vel r\xE1pido e",
    accent: "f\xE1cil"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      alignItems: "flex-end",
      marginTop: "var(--space-6)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Buscar",
    icon: "search",
    placeholder: "Nome do empreendimento",
    style: {
      flex: "1 1 240px"
    }
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Cidade",
    options: ["Paulínia", "Campinas", "Sumaré"],
    placeholder: "Todas as cidades",
    style: {
      width: 200
    }
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Dormit\xF3rios",
    options: ["2 Dorms.", "3 Dorms."],
    placeholder: "Qualquer",
    style: {
      width: 180
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      marginTop: "var(--space-5)"
    }
  }, ["Todos", "Lançamento", "Em obras", "Entregue"].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onClick: () => setStatus(s),
    style: {
      border: "none",
      background: "none",
      padding: 0,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: status === s ? "navy" : "outline"
  }, s))), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)"
    }
  }, list.length, " empreendimentos")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: "var(--space-5)",
      marginTop: "var(--space-6)"
    }
  }, list.map(p => /*#__PURE__*/React.createElement(PropertyCard, _extends({
    key: p.name
  }, p, {
    onClick: () => go("detail", p)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginTop: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    iconAfter: "plus"
  }, "Carregar mais")));
}
window.ListingScreen = ListingScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Listing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Site.jsx
try { (() => {
const {
  NavBar,
  Footer
} = window.SPLEngenhariaDesignSystem_c3487c;
function Site() {
  const [screen, setScreen] = React.useState("Home");
  const [property, setProperty] = React.useState(null);
  const go = (s, p) => {
    if (p) setProperty(p);
    setScreen(s);
    window.scrollTo(0, 0);
  };
  const overHero = screen === "Home" || screen === "Institucional";
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: overHero ? {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10
    } : null
  }, /*#__PURE__*/React.createElement(NavBar, {
    items: NAV,
    active: screen === "detail" ? "Nossos imóveis" : screen,
    tone: overHero ? "inverse" : "light",
    assetBase: ASSETS,
    onNavigate: go,
    cta: "Portal do cliente"
  })), /*#__PURE__*/React.createElement("div", null, screen === "Home" ? /*#__PURE__*/React.createElement(HomeScreen, {
    go: go
  }) : null, screen === "Nossos imóveis" ? /*#__PURE__*/React.createElement(ListingScreen, {
    go: go
  }) : null, screen === "detail" ? /*#__PURE__*/React.createElement(DetailScreen, {
    property: property,
    go: go
  }) : null, screen === "Institucional" || screen === "Faça parte" ? /*#__PURE__*/React.createElement(InstitucionalScreen, null) : null, screen === "Contato" ? /*#__PURE__*/React.createElement(InstitucionalScreen, null) : null), /*#__PURE__*/React.createElement(Footer, {
    columns: FOOTER_COLUMNS,
    assetBase: ASSETS
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(Site, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Site.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.jsx
try { (() => {
const NAV = ["Home", "Nossos imóveis", "Institucional", "Faça parte", "Contato"];
const ASSETS = "../../assets";
const PROPERTIES = [{
  name: "Botaniq",
  kind: "Home",
  city: "Paulínia",
  status: "Lançamento",
  attributes: [{
    icon: "bed-double",
    label: "2 Dorms."
  }, {
    icon: "ruler",
    label: "58 m²"
  }]
}, {
  name: "Reserva SPL",
  kind: "Residencial",
  city: "Campinas",
  status: "Em obras",
  attributes: [{
    icon: "bed-double",
    label: "3 Dorms."
  }, {
    icon: "ruler",
    label: "78 m²"
  }]
}, {
  name: "Vila Sereno",
  kind: "Home",
  city: "Sumaré",
  status: "Em obras",
  attributes: [{
    icon: "bed-double",
    label: "2 Dorms."
  }, {
    icon: "car",
    label: "1 Vaga"
  }]
}, {
  name: "Alto da Mata",
  kind: "Residencial",
  city: "Paulínia",
  status: "Entregue",
  attributes: [{
    icon: "bed-double",
    label: "3 Dorms."
  }, {
    icon: "ruler",
    label: "92 m²"
  }]
}, {
  name: "Praça Nova",
  kind: "Home",
  city: "Campinas",
  status: "Entregue",
  attributes: [{
    icon: "bed-double",
    label: "2 Dorms."
  }, {
    icon: "ruler",
    label: "55 m²"
  }]
}, {
  name: "Jardim Aurora",
  kind: "Residencial",
  city: "Sumaré",
  status: "Lançamento",
  attributes: [{
    icon: "bed-double",
    label: "2 Dorms."
  }, {
    icon: "ruler",
    label: "61 m²"
  }]
}];
const FOOTER_COLUMNS = [{
  title: "Imóveis",
  links: ["Lançamentos", "Em obras", "Entregues", "Portal do cliente"]
}, {
  title: "Institucional",
  links: ["Nossa história", "Manifesto", "Faça parte", "Investidor"]
}, {
  title: "Contato",
  links: ["Fale com um consultor", "(19) 3874-0000", "contato@spl.com.br", "Paulínia · SP"]
}];
Object.assign(window, {
  NAV,
  ASSETS,
  PROPERTIES,
  FOOTER_COLUMNS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Boomerang = __ds_scope.Boomerang;

__ds_ns.BoomerangMask = __ds_scope.BoomerangMask;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.BOOMERANG_VIEWBOX = __ds_scope.BOOMERANG_VIEWBOX;

__ds_ns.VOLTA_D = __ds_scope.VOLTA_D;

__ds_ns.IDA_D = __ds_scope.IDA_D;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.ICON_PATHS = __ds_scope.ICON_PATHS;

__ds_ns.ICON_ALIASES = __ds_scope.ICON_ALIASES;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.SearchBar = __ds_scope.SearchBar;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.SidebarNav = __ds_scope.SidebarNav;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.ObraTimeline = __ds_scope.ObraTimeline;

__ds_ns.PropertyCard = __ds_scope.PropertyCard;

})();
