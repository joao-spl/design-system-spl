/** Dropdown. Options accept strings or {value,label} objects. */
export interface SelectOption { value: string; label: string }
export interface SelectProps {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  options?: (string | SelectOption)[];
  placeholder?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  style?: React.CSSProperties;
}
export declare function Select(props: SelectProps): JSX.Element;
