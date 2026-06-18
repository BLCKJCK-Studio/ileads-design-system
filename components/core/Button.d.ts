import * as React from 'react';
/** @startingPoint section="Core" subtitle="Botón píldora de iLeads" viewport="320x80" */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = coral (default), cobalt = azul sólido, ghost = outline, soft = tinte cobalto */
  variant?: 'primary' | 'cobalt' | 'ghost' | 'soft';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}
export function Button(props: ButtonProps): JSX.Element;
