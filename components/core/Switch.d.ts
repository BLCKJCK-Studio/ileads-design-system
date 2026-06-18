export interface SwitchProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
}
export function Switch(props: SwitchProps): JSX.Element;
