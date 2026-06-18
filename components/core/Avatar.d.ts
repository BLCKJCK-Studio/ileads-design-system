export interface AvatarProps {
  src?: string;
  /** iniciales si no hay foto (1–2 letras) */
  initials?: string;
  size?: number;
}
export function Avatar(props: AvatarProps): JSX.Element;
