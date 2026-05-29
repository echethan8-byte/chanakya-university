import { useState } from 'react'
import { T, inputStyle } from '../tokens'
import { postRegistration } from '../api/api'

const COURSE_OPTIONS = [
  'BTech – Computer Science',
  'BTech – Electronics & Communication',
  'BTech – Mechanical Engineering',
  'BTech – Civil Engineering',
  'MTech – Artificial Intelligence',
  'MSc – Data Science',
  'MBA – Business Administration',
  'BA – Liberal Arts',
]

export default function RegModal({ onClose, onSuccess }) {
  const [form, setForm]       = useState({ name: '', course: '', email: '', phone: '' })
  const [consent, setConsent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)
  const [err, setErr]         = useState('')

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const validate = () => {
    if (!form.name.trim())   return 'Full name is required.'
    if (!form.course)        return 'Please select a course.'
    if (!form.email.includes('@')) return 'Enter a valid email address.'
    if (form.phone.length < 10)    return 'Enter a valid phone number.'
    if (!consent)            return 'Please give consent to proceed.'
    return null
  }

  const submit = async () => {
    const error = validate()
    if (error) { setErr(error); return }

    setLoading(true)
    setErr('')
    try {
      await postRegistration({ ...form, consent })
      setDone(true)
      onSuccess?.(`Welcome, ${form.name}! We'll contact you about ${form.course}.`)
    } catch (e) {
      const data = e.response?.data
      if (data) {
        // DRF field errors → flatten to string
        const msg = Object.values(data).flat().join(' ')
        setErr(msg || 'Registration failed. Please try again.')
      } else {
        setErr('Unable to reach the server. Check your connection.')
      }
    } finally {
      setLoading(false)
    }
  }

  const inp = inputStyle

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div style={{ background: T.surface, borderRadius: 16, width: '100%', maxWidth: 500, padding: '2rem', boxShadow: '0 8px 32px rgba(0,0,0,0.18)', position: 'relative', maxHeight: '95vh', overflowY: 'auto' }}>

        {!done ? (
          <>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.4rem' }}>
              <div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.3rem', color: T.brand }}>Welcome to Chanakya University</div>
                <p style={{ fontSize: 13, color: T.textMuted, marginTop: 4 }}>Register your interest to explore the portal</p>
              </div>
              <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: T.textMuted, padding: '4px 8px', borderRadius: 6 }}>✕</button>
            </div>

            {/* Error */}
            {err && (
              <div style={{ background: T.dangerLight, color: T.danger, padding: '9px 13px', borderRadius: 8, fontSize: 13, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                ⚠️ {err}
              </div>
            )}

            {/* Row 1 */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: T.textMuted, marginBottom: 5 }}>Full Name *</label>
                <input style={inp} placeholder="e.g. Arjun Sharma" value={form.name} onChange={set('name')} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: T.textMuted, marginBottom: 5 }}>Interested Course *</label>
                <select style={{ ...inp }} value={form.course} onChange={set('course')}>
                  <option value="">Select course…</option>
                  {COURSE_OPTIONS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* Row 2 */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: T.textMuted, marginBottom: 5 }}>Email Address *</label>
                <input style={inp} type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: T.textMuted, marginBottom: 5 }}>Phone Number *</label>
                <input style={inp} type="tel" placeholder="+91 9XXXXXXXXX" value={form.phone} onChange={set('phone')} />
              </div>
            </div>

            {/* Consent */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: '1.2rem', fontSize: 13, color: T.textMuted }}>
              <input type="checkbox" id="consent" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: 2, flexShrink: 0 }} />
              <label htmlFor="consent">I consent to Chanakya University contacting me via email/phone regarding admissions, courses, and campus events.</label>
            </div>

            <button
              onClick={submit}
              disabled={loading}
              style={{ width: '100%', padding: '12px', background: loading ? '#e0ab7a' : T.accent, color: '#fff', border: 'none', borderRadius: 8, fontFamily: 'inherit', fontSize: 14, fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.2s' }}
            >
              {loading ? '⏳ Submitting…' : '🎓 Register & Explore'}
            </button>
            <p style={{ fontSize: 12, color: T.textLight, textAlign: 'center', marginTop: 10 }}>Your details are used for inquiry purposes only.</p>
          </>
        ) : (
          /* Success */
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{ fontSize: 52, marginBottom: '0.8rem' }}>🎉</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '1.25rem', color: T.success, marginBottom: 8 }}>Registration Successful!</div>
            <p style={{ fontSize: 14, color: T.textMuted, maxWidth: 340, margin: '0 auto' }}>
              Welcome, <strong>{form.name}</strong>! Our admissions team will contact you about <strong>{form.course}</strong> soon.
            </p>
            <button onClick={onClose} style={{ marginTop: '1.4rem', padding: '10px 28px', background: T.brand, color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14 }}>
              Start Exploring →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
