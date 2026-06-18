import React from 'react';

/** PlanCard — tarjeta de licencia con borde superior de color, precio y features. */
export function PlanCard({ name, price, unit, accent = 'var(--cobalt)', featured = false, badge, features = [], cta = 'Empezar gratis' }) {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--r-xl)',
      borderTop: `6px solid ${accent}`, padding: '32px 26px', display: 'flex', flexDirection: 'column',
      boxShadow: featured ? '0 30px 60px -26px rgba(122,79,224,.5)' : 'var(--shadow-card)',
      transform: featured ? 'translateY(-10px)' : 'none', position: 'relative', fontFamily: 'var(--font-sans)',
    }}>
      {badge && <span style={{ position: 'absolute', top: -15, left: '50%', transform: 'translateX(-50%)', background: accent, color: '#fff', fontWeight: 800, fontSize: 13, letterSpacing: '.06em', textTransform: 'uppercase', padding: '6px 16px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap' }}>{badge}</span>}
      <div style={{ fontWeight: 800, fontSize: 25, letterSpacing: '-.02em', color: accent }}>{name}</div>
      <div style={{ fontWeight: 800, fontSize: 44, letterSpacing: '-.04em', marginTop: 12 }}>{price}<small style={{ fontSize: 17, fontWeight: 600, color: 'var(--text-muted)' }}> {unit}</small></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11, margin: '20px 0', paddingTop: 18, borderTop: '1px solid var(--line)' }}>
        {features.map((f, i) => (
          <span key={i} style={{ display: 'flex', gap: 11, fontSize: 16, fontWeight: 600, color: 'var(--text-muted)' }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--success)', flex: 'none', marginTop: 2 }}><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{f}
          </span>
        ))}
      </div>
      <a href="#" style={{ marginTop: 'auto', textAlign: 'center', borderRadius: 'var(--r-pill)', fontWeight: 800, fontSize: 16, padding: '13px 0', textDecoration: 'none', background: featured ? 'var(--cobalt)' : 'var(--cobalt-tint)', color: featured ? '#fff' : 'var(--cobalt)' }}>{cta}</a>
    </div>
  );
}
