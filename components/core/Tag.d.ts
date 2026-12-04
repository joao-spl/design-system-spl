/** Compact attribute or status label. */
export interface TagProps {
  tone?: "neutral" | "navy" | "accent" | "highlight" | "outline";
  /** Optional leading Lucide icon. */
  icon?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Tag(props: TagProps): JSX.Element;
