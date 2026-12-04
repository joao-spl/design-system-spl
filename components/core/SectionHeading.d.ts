/**
 * Section opener: cyan uppercase eyebrow, extrabold title, optional accent word
 * closed with a period — the brandbook's signature headline device
 * ("O movimento que transforma.").
 */
export interface SectionHeadingProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  /** Highlighted final word(s), rendered in azul claro and followed by a period. */
  accent?: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "inverse";
  align?: "left" | "center";
  style?: React.CSSProperties;
}
export declare function SectionHeading(props: SectionHeadingProps): JSX.Element;
