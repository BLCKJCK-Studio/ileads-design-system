import React from 'react';

/** Input de iLeads — radio 12px, foco cobalto con ring. */
export function Input({ ...rest }) {
  return (
    <input {...rest} style={{
      fontFamily: 'var(--font-sans)', fontSize: 16, fontWeight: 500, color: 'var(--text)',
      background: 'var(--surface)', border: '1.5px solid var(--line-strong)', borderRadius: 12,
      padding: '.6em .9em', outline: 'none', width: '100%', ...(rest.style || {}),
    }}
      onFocus={(e) => { e.target.style.borderColor = 'var(--cobalt)'; e.target.style.boxShadow = '0 0 0 3px var(--cobalt-tint)'; rest.onFocus && rest.onFocus(e); }}
      onBlur={(e) => { e.target.style.borderColor = 'var(--line-strong)'; e.target.style.boxShadow = 'none'; rest.onBlur && rest.onBlur(e); }}
    />
  );
}
