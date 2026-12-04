/** Radio group. Options accept strings or {value,label}. */
export interface RadioProps {
  name: string;
  options?: (string | { value: string; label: string })[];
  value?: string;
  defaultValue?: string;
  direction?: "column" | "row";
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
export declare function Radio(props: RadioProps): JSX.Element;
