/**
 * Property finder used on the website hero ("Encontre seu imóvel rápido e fácil").
 * @startingPoint section="Website" subtitle="Hero property finder" viewport="700x160"
 */
export interface SearchBarProps {
  placeholder?: string;
  /** Filter dropdowns, e.g. [{label:"Selecione cidade", options:["Paulínia"]}] */
  filters?: { label: string; options?: string[] }[];
  /** Primary button label. */
  action?: string;
  elevated?: boolean;
  onAction?: () => void;
  style?: React.CSSProperties;
}
export declare function SearchBar(props: SearchBarProps): JSX.Element;
