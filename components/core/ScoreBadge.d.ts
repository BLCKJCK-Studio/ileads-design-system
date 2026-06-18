/** @startingPoint section="Core" subtitle="Gauge de score por temperatura" viewport="120x120" */
export interface ScoreBadgeProps {
  /** 0–100; define color: ≥70 coral, 52–69 magenta, <52 cobalto */
  score?: number;
  size?: number;
}
export function ScoreBadge(props: ScoreBadgeProps): JSX.Element;
