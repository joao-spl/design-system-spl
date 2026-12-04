/**
 * Empreendimento card for listings and the website hero.
 * @startingPoint section="Website" subtitle="Property listing card" viewport="700x420"
 */
export interface PropertyCardProps {
  /** e.g. "Botaniq" */
  name: string;
  /** Product line, e.g. "Home" */
  kind?: string;
  city?: string;
  /** e.g. "Lançamento", "Em obras", "Entregue" */
  status?: string;
  /** Icon + label pairs, e.g. [{icon:"bed-double",label:"2 Dorms."}] */
  attributes?: { icon: string; label: string }[];
  /** Photo URL; a labelled placeholder shows when absent. */
  image?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function PropertyCard(props: PropertyCardProps): JSX.Element;
