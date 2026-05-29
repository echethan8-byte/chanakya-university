import { T } from '../tokens'

const NAV = [
  { key: 'courses',   label: '📚 Courses'   },
  { key: 'faculty',   label: '👩‍🏫 Faculty'   },
  { key: 'hostel',    label: '🏠 Hostel'    },
  { key: 'transport', label: '🚌 Transport' },
]

export default function Header({ page, setPage, onRegister }) {
  return (
    <header style={{ background: T.brand, color: '#fff', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 16px rgba(0,0,0,0.2)', flexWrap: 'wrap', gap: 8 }}>
      {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              onClick={() => setPage && setPage('courses')}
              title="Chanakya University — Home"
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
            >
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: '#fff' }}>Chanakya University</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.04em' }}>Inquiry Portal</div>
            </div>
          </div>
        </div>

      {/* Nav */}
      <nav style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {NAV.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setPage(key)}
            style={{
              background: page === key ? 'rgba(255,255,255,0.15)' : 'none',
              border: 'none',
              color: page === key ? '#fff' : 'rgba(255,255,255,0.75)',
              padding: '8px 14px',
              borderRadius: 8,
              fontFamily: 'inherit',
              fontSize: 13.5,
              cursor: 'pointer',
              fontWeight: page === key ? 500 : 400,
              transition: 'background 0.15s',
            }}
          >
            {label}
          </button>
        ))}
        <button
          onClick={onRegister}
          style={{ marginLeft: 8, padding: '8px 16px', background: T.accent, color: '#fff', border: 'none', borderRadius: 8, fontFamily: 'inherit', fontSize: 13.5, fontWeight: 500, cursor: 'pointer' }}
        >
          Register
        </button>
      </nav>
    </header>
  )
}
