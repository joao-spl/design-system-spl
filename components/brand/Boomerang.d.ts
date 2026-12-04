/**
 * Decorative brand shape ("bumerangue") pulled from the logo icon.
 * Direction is semantic: "ida" for product/delivery/what SPL offers,
 * "volta" for legacy/pride/who SPL is (Brandbook 06, p.39-41).
 */
export interface BoomerangProps {
  direction?: "ida" | "volta";
  /** Any brand colour token. Default azul claro. */
  color?: string;
  /** Width in px. */
  size?: number;
  rotate?: number;
  opacity?: number;
  style?: React.CSSProperties;
}
export declare function Boomerang(props: BoomerangProps): JSX.Element;
