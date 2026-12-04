/**
 * SPL action button.
 * @startingPoint section="Core" subtitle="Buttons, tags and cards" viewport="700x300"
 */
export interface ButtonProps {
  /** primary = azul médio (default). accent = azul claro. highlight = goiaba, for one stand-out CTA per view. inverse = white, on navy or photography. */
  variant?: "primary" | "secondary" | "accent" | "highlight" | "ghost" | "inverse";
  size?: "sm" | "md" | "lg";
  /** Lucide icon name rendered before the label. */
  icon?: string;
  /** Lucide icon name rendered after the label. */
  iconAfter?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Button(props: ButtonProps): JSX.Element;
