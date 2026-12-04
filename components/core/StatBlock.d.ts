/** Big-number statistic with a light support label. */
export interface StatBlockProps {
  value: React.ReactNode;
  label: React.ReactNode;
  tone?: "navy" | "accent" | "highlight" | "inverse";
  align?: "left" | "center";
  style?: React.CSSProperties;
}
export declare function StatBlock(props: StatBlockProps): JSX.Element;
