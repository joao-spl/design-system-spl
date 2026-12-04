/**
 * Outline icon. Renders inline SVG from the design system's own icon registry
 * (components/core/iconPaths.js — no CDN, no CSS mask). The set is Lucide,
 * substituted for SPL's proprietary icons, which were supplied only as artwork
 * inside the brand book — see readme.md > ICONOGRAPHY.
 * Icons are never filled and never used without an adjacent text label.
 */
export interface IconProps {
  /** Icon name in kebab-case, e.g. "map-pin", "bed-double", "download". Unknown names render nothing and warn. */
  name: string;
  /** Square size in px. Default 20. */
  size?: number;
  /** Stroke colour, any CSS value. Defaults to currentColor. */
  color?: string;
  /** "light" drops the stroke to 1.5px. */
  strokeWeight?: "regular" | "light";
  style?: React.CSSProperties;
}
export declare function Icon(props: IconProps): JSX.Element | null;
