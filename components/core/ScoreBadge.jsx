import React from 'react';

/**
 * ScoreBadge — gauge cuadrado que se llena por score y se colorea por
 * temperatura (caliente ≥70 coral · tibio 52–69 magenta · frío <52 cobalto).
 * Componente firma del CRM de iLeads.
 */
export function ScoreBadge({ score = 0, size = 56 }) {
  const temp = score >= 70 ? 'var(--coral)' : score >= 52 ? 'var(--magenta)' : 'var(--cobalt)';
  return (
    <span style={{
      position: 'relative', width: size, height: size, borderRadius: 14, overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      border: `1.5px solid color-mix(in srgb, ${temp} 38%, transparent)`,
      background: `color-mix(in srgb, ${temp} 12%, var(--surface))`, fontFamily: 'var(--font-sans)',
    }}>
      <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${score}%`,
        background: `color-mix(in srgb, ${temp} 20%, transparent)`, zIndex: 0 }} />
      <b style={{ position: 'relative', zIndex: 1, fontWeight: 800, fontSize: size * 0.4, color: temp, lineHeight: 1 }}>{score}</b>
      <span style={{ position: 'relative', zIndex: 1, fontSize: size * 0.15, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>score</span>
    </span>
  );
}
