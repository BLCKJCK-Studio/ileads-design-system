import React from 'react';

/** Avatar de iLeads — circular; foto o iniciales con degradado cobalto→coral. */
export function Avatar({ src, initials = '', size = 48 }) {
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%', flex: 'none', overflow: 'hidden',
      display: 'grid', placeItems: 'center', color: '#fff', fontFamily: 'var(--font-sans)',
      fontWeight: 800, fontSize: size * 0.36, letterSpacing: '-.02em',
      background: src ? `center/cover no-repeat url(${src})` : 'linear-gradient(135deg, var(--cobalt), var(--coral))',
    }}>{!src && initials}</span>
  );
}
