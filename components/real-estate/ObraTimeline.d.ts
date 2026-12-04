/** Construction-stage timeline. */
export interface ObraTimelineProps {
  steps?: { label: string; detail?: string; state?: "done" | "current" | "todo" }[];
  style?: React.CSSProperties;
}
export declare function ObraTimeline(props: ObraTimelineProps): JSX.Element;
