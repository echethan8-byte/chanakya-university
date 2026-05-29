// ─── COLOUR PALETTE ─────────────────────────────────────────────────────────
export const T = {
  brand:        '#1a3a5c',
  brandLight:   '#e8f0f9',
  brandMid:     '#2e6da8',
  accent:       '#c8822a',
  accentLight:  '#fdf4e8',
  success:      '#1c6b3a',
  successLight: '#e6f4ec',
  danger:       '#a82828',
  dangerLight:  '#fce8e8',
  text:         '#1a1a1a',
  textMuted:    '#5a6370',
  textLight:    '#8a939e',
  bg:           '#f4f6f8',
  surface:      '#ffffff',
  border:       '#dde2e8',
  borderDark:   '#b4bcc6',
}

// ─── REUSABLE STYLE HELPERS ──────────────────────────────────────────────────
export const pill = (color = 'gray') => ({
  display: 'inline-flex', alignItems: 'center', gap: 4,
  padding: '3px 9px', borderRadius: 20, fontSize: 12, border: '1px solid',
  ...(color === 'blue'  ? { background: T.brandLight,   color: T.brand,   borderColor: '#b5cce6' }
    : color === 'gold'  ? { background: T.accentLight,  color: T.accent,  borderColor: '#e4c693' }
    : color === 'green' ? { background: T.successLight, color: T.success, borderColor: '#94d4ae' }
    :                     { background: '#f0f2f4',       color: T.textMuted, borderColor: T.border }),
})

export const card = {
  background: T.surface,
  border: `1px solid ${T.border}`,
  borderRadius: 12,
  padding: '20px 22px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
  position: 'relative',
  overflow: 'hidden',
}

export const badge = (color = 'brand') => ({
  display: 'inline-flex', alignItems: 'center', gap: 4,
  padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500,
  ...(color === 'brand'   ? { background: T.brandLight,   color: T.brand   }
    : color === 'success' ? { background: T.successLight, color: T.success }
    :                       { background: T.accentLight,  color: T.accent  }),
})

export const inputStyle = {
  width: '100%', padding: '9px 12px',
  border: `1.5px solid ${T.border}`, borderRadius: 8,
  fontFamily: 'inherit', fontSize: 14,
  color: T.text, background: T.surface,
  boxSizing: 'border-box', outline: 'none',
}
