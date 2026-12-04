/**
 * Vertical navigation for the client portal.
 * @startingPoint section="Portal" subtitle="Navy sidebar navigation" viewport="700x400"
 */
export interface SidebarNavProps {
  items?: { label: string; icon: string }[];
  active?: string;
  footer?: React.ReactNode;
  assetBase?: string;
  onNavigate?: (label: string) => void;
  style?: React.CSSProperties;
}
export declare function SidebarNav(props: SidebarNavProps): JSX.Element;
