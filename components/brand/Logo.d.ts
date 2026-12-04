/**
 * The SPL Engenharia brand lockup.
 * Minimum sizes are enforced: 120px for the lockup, 32px for the icon (Brandbook 02, p.18).
 */
export interface LogoProps {
  /** Colour combination. Only these five brand-approved combinations exist. */
  variant?: "navy" | "white" | "duotone" | "cinza";
  /** "lockup" = icon + logotipo (default, preferred). "icon" = icon only — allowed only on pieces that also carry the full lockup. */
  mark?: "lockup" | "icon";
  /** Rendered width in px. Defaults to 168 (lockup) / 40 (icon). */
  width?: number;
  /** Path prefix to the assets folder, relative to the page. Default "assets". */
  assetBase?: string;
  style?: React.CSSProperties;
}
export declare function Logo(props: LogoProps): JSX.Element;
