/**
 * Marketing site header. Item set from the brandbook website example:
 * Home · Nossos imóveis · Institucional · Faça parte · Contato · Portal do cliente · Investidor.
 */
export interface NavBarProps {
  items?: (string | { label: string })[];
  /** Label of the active item — gets a cyan underline. */
  active?: string;
  /** "inverse" for transparent-over-hero usage. */
  tone?: "light" | "inverse";
  assetBase?: string;
  /** Right-hand button label; pass null to hide. */
  cta?: string | null;
  onNavigate?: (label: string) => void;
  style?: React.CSSProperties;
}
export declare function NavBar(props: NavBarProps): JSX.Element;
