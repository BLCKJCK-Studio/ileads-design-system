import React from 'react';

/** Badge / chip de iLeads — píldora de bajo realce con tinte de color. */
export function Badge({ tone = 'cobalt', children, ...rest }) {
  const map = {
    cobalt: ['var(--cobalt-tint)', 'var(--cobalt)'],
    coral: ['var(--coral-tint)', 'var(--coral)'],
    green: ['rgba(31,138,91,.12)', 'var(--team)'],
    gold: ['rgba(247,201,72,.18)', '#B0790A'],
    neutral: ['var(--surface-2)', 'var(--text-muted)'],
  };
  const [bg, fg] = map[tone] || map.cobalt;
  return (
    <span {...rest} style={{
      display: 'inline-flex', alignItems: 'center', gap: '.4em',
      fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 13,
      letterSpacing: '.02em', padding: '.4em .9em', borderRadius: 'var(--r-pill)',
      background: bg, color: fg, ...(rest.style || {}),
    }}>{children}</span>
  );
}
