import React from 'react';

/**
 * Botón de iLeads — píldora. Primario coral (CTA) por defecto.
 */
export function Button({ variant = 'primary', size = 'md', children, ...rest }) {
  const pad = size === 'lg' ? '1em 2em' : size === 'sm' ? '.55em 1.1em' : '.8em 1.6em';
  const fs = size === 'lg' ? 18 : size === 'sm' ? 14 : 16;
  const styles = {
    primary: { background: 'var(--il-cta)',    color: '#fff', boxShadow: 'var(--shadow-cta-coral)' },
    cobalt:  { background: 'var(--il-brand)',  color: '#fff', boxShadow: 'var(--shadow-cta-cobalt)' },
    ghost:   { background: 'transparent',      color: 'var(--il-white)', borderColor: 'var(--il-border)' },
    soft:    { background: 'var(--il-cobalt-tint)', color: 'var(--il-brand)' },
  }[variant] || {};
  return (
    <button {...rest} style={{
      fontFamily: 'var(--il-font-body)', fontWeight: 800, fontSize: fs, padding: pad,
      borderRadius: 'var(--r-pill)', border: '2px solid transparent', cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '.5em',
      transition: `transform var(--il-duration-fast) var(--ease)`, ...styles, ...(rest.style || {}),
    }}>{children}</button>
  );
}
