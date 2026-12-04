/** Underlined tabs. */
export interface TabsProps {
  items?: (string | { label: string })[];
  value?: string;
  defaultValue?: string;
  tone?: "light" | "inverse";
  onChange?: (label: string) => void;
  style?: React.CSSProperties;
}
export declare function Tabs(props: TabsProps): JSX.Element;
