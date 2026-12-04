/** Site footer on azul escuro. */
export interface FooterProps {
  columns?: { title: string; links: string[] }[];
  /** Brand payoff line, set light and large. */
  payoff?: string;
  assetBase?: string;
  social?: string[];
  style?: React.CSSProperties;
}
export declare function Footer(props: FooterProps): JSX.Element;
