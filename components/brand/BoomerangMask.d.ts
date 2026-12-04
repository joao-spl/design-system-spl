/**
 * Photography masked into a boomerang silhouette (Brandbook 06, p.43-44).
 * Never fully confine the photo's subject inside the mask — let a person or
 * product break the edge, or pair the mask with an unmasked foreground element.
 */
export interface BoomerangMaskProps {
  direction?: "ida" | "volta";
  /** Image URL. If omitted, children are clipped instead. */
  src?: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function BoomerangMask(props: BoomerangMaskProps): JSX.Element;
