import { T } from '../tokens'

export default function Hero({ onRegister }) {
  return (
    <div style={{ background: 'linear-gradient(135deg,#1a3a5c 0%,#2e6da8 60%,#1a5c4a 100%)', color: '#fff', padding: '4rem 2rem 3rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Dot grid overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '30px 30px', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', maxWidth: 640, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: '5px 14px', fontSize: 13, marginBottom: '1.2rem' }}>
          🎓 Admissions 2026 — Now Open
        </div>

        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, lineHeight: 1.2, marginBottom: '0.8rem' }}>
          Explore Our World-Class Campus
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.78)', marginBottom: '2rem' }}>
          Discover courses, meet our faculty, find accommodation — everything you need for your university journey.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={onRegister}
            style={{ padding: '11px 24px', background: T.accent, color: '#fff', border: 'none', borderRadius: 8, fontFamily: 'inherit', fontSize: 14, fontWeight: 500, cursor: 'pointer', boxShadow: '0 4px 14px rgba(200,130,42,0.4)' }}
          >
            Register Interest
          </button>
          <a
            href="#courses"
            style={{ padding: '11px 24px', background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.35)', borderRadius: 8, fontFamily: 'inherit', fontSize: 14, fontWeight: 500, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            Browse Courses ↓
          </a>
        </div>
      </div>
    </div>
  )
}
