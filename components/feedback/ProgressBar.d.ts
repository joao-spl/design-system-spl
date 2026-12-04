/** Percentage bar — used for obra progress in the portal. */
export interface ProgressBarProps {
  /** 0-100. */
  value?: number;
  label?: React.ReactNode;
  showValue?: boolean;
  tone?: "accent" | "navy" | "highlight";
  style?: React.CSSProperties;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
