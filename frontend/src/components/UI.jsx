import { useEffect } from 'react'
import { T, pill, badge, card } from '../tokens'

// ─── STAT CARD ───────────────────────────────────────────────────────────────
export function StatCard({ icon, num, label }) {
  return (
    <div style={{ ...card, flex: 1, minWidth: 140, padding: '16px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
      <span style={{ fontSize: 28 }}>{icon}</span>
      <div>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.8rem', fontWeight: 700, color: T.brand, lineHeight: 1 }}>{num}</div>
        <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>{label}</div>
      </div>
    </div>
  )
}

// ─── PILL ────────────────────────────────────────────────────────────────────
export function Pill({ children, color = 'gray' }) {
  return <span style={pill(color)}>{children}</span>
}

// ─── BADGE ───────────────────────────────────────────────────────────────────
export function Badge({ children, color = 'brand' }) {
  return <span style={badge(color)}>{children}</span>
}

// ─── ACCENT TOP BAR ──────────────────────────────────────────────────────────
export function AccentBar({ color }) {
  const bg =
    color === 'gold'  ? 'linear-gradient(90deg,#c8822a,#e6b74d)'
    : color === 'green' ? 'linear-gradient(90deg,#1c6b3a,#2e9e5a)'
    : `linear-gradient(90deg,${T.brand},${T.brandMid})`
  return <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: bg }} />
}

// ─── SPINNER ─────────────────────────────────────────────────────────────────
export function Spinner({ text = 'Loading…' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 1rem', gap: 14 }}>
      <div style={{ width: 40, height: 40, border: `4px solid ${T.brandLight}`, borderTopColor: T.brand, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      <p style={{ color: T.textMuted, fontSize: 14 }}>{text}</p>
    </div>
  )
}

// ─── ERROR BOX ───────────────────────────────────────────────────────────────
export function ErrorBox({ message, onRetry }) {
  return (
    <div style={{ background: '#fce8e8', border: '1px solid #e0a0a0', borderRadius: 10, padding: '1.5rem', textAlign: 'center', color: '#a82828' }}>
      <div style={{ fontSize: 28, marginBottom: 8 }}>⚠️</div>
      <p style={{ marginBottom: 12 }}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} style={{ padding: '8px 18px', background: T.brand, color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit' }}>
          Retry
        </button>
      )}
    </div>
  )
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
export function Toast({ msg, type = 'success', onHide }) {
  useEffect(() => {
    if (msg) { const t = setTimeout(onHide, 3500); return () => clearTimeout(t) }
  }, [msg])

  if (!msg) return null
  const bg = type === 'error' ? '#a82828' : '#1c6b3a'
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 500, background: bg, color: '#fff', padding: '12px 20px', borderRadius: 8, fontSize: 14, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', maxWidth: 340, display: 'flex', alignItems: 'center', gap: 10 }}>
      <span>{type === 'error' ? '❌' : '✅'}</span>
      {msg}
    </div>
  )
}

// ─── PAGE HEADER ─────────────────────────────────────────────────────────────
export function PageHeader({ title, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: `2px solid ${T.brandLight}`, flexWrap: 'wrap', gap: 10 }}>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.7rem', color: T.brand }}>{title}</h2>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>{children}</div>
    </div>
  )
}

// ─── SELECT / INPUT helpers ───────────────────────────────────────────────────
const ctrlStyle = {
  padding: '8px 12px', border: `1.5px solid #dde2e8`, borderRadius: 8,
  fontFamily: 'inherit', fontSize: 13.5, color: '#1a1a1a', background: '#fff',
}

export function Select({ value, onChange, children }) {
  return <select value={value} onChange={e => onChange(e.target.value)} style={ctrlStyle}>{children}</select>
}

export function SearchInput({ value, onChange, placeholder = 'Search…' }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ ...ctrlStyle, minWidth: 180 }}
    />
  )
}
