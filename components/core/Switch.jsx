import React from 'react';

/** Switch iOS de iLeads — knob con resorte; on = cobalto. */
export function Switch({ checked = false, onChange }) {
  return (
    <button role="switch" aria-checked={checked} onClick={() => onChange && onChange(!checked)} style={{
      width: 46, height: 26, borderRadius: 'var(--r-pill)', position: 'relative', cursor: 'pointer',
      border: '1.5px solid', borderColor: checked ? 'var(--cobalt)' : 'var(--line-strong)',
      background: checked ? 'var(--cobalt)' : 'var(--surface-2)', transition: 'background .22s, border-color .22s', flex: 'none',
    }}>
      <span style={{ position: 'absolute', top: '50%', left: checked ? 'calc(100% - 21px)' : 2, width: 18, height: 18,
        borderRadius: '50%', background: '#fff', transform: 'translateY(-50%)', boxShadow: '0 1px 4px rgba(0,0,0,.3)',
        transition: 'left .22s var(--ease-spring)' }} />
    </button>
  );
}
