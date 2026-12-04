/** Text field. Set multiline for a textarea. */
export interface InputProps {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** Error message; also turns the border red. */
  error?: React.ReactNode;
  /** Leading Lucide icon name. */
  icon?: string;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  value?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
export declare function Input(props: InputProps): JSX.Element;
