import * as React from 'react';
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'cobalt' | 'coral' | 'green' | 'gold' | 'neutral';
  children?: React.ReactNode;
}
export function Badge(props: BadgeProps): JSX.Element;
