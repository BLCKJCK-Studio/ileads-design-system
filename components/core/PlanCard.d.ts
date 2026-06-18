/** @startingPoint section="Core" subtitle="Tarjeta de licencia/plan" viewport="300x420" */
export interface PlanCardProps {
  name: string;
  price: string;
  unit?: string;
  /** color de marca del plan (Lite cobalto, Pro violeta, Team verde, Enterprise naranja) */
  accent?: string;
  featured?: boolean;
  badge?: string;
  features?: string[];
  cta?: string;
}
export function PlanCard(props: PlanCardProps): JSX.Element;
