/** Breadcrumb trail; the last entry is the current page. */
export interface BreadcrumbProps {
  items?: string[];
  tone?: "light" | "inverse";
  style?: React.CSSProperties;
}
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
