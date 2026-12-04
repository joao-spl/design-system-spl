/** Icon-only button. Requires aria-label since there is no visible text. */
export interface IconButtonProps {
  /** Lucide icon name. */
  icon: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "inverse";
  shape?: "square" | "pill";
  disabled?: boolean;
  "aria-label"?: string;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
