/** Content surface. */
export interface CardProps {
  tone?: "light" | "subtle" | "navy" | "deep";
  /** Applies the brand's diagonal bottom-right cut. */
  cut?: boolean;
  /** Adds hover lift + shadow for clickable cards. */
  interactive?: boolean;
  padding?: number | string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Card(props: CardProps): JSX.Element;
