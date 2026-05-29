import { useState, useEffect } from 'react'
import { fetchHostel } from '../api/api'
import { T } from '../tokens'
import { Badge, Pill, AccentBar, PageHeader, Select, Spinner, ErrorBox } from '../components/UI'

const ALL_COURSES = [
  'BTech – Computer Science',
  'BTech – Electronics & Communication',
  'BTech – Mechanical Engineering',
  'BTech – Civil Engineering',
  'MTech – Artificial Intelligence',
  'MSc – Data Science',
  'MBA – Business Administration',
  'BA – Liberal Arts',
]

export default function HostelPage() {
  const [rooms,   setRooms]   = useState([])
  const [filter,  setFilter]  = useState('all')
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')

  const load = async () => {
    setLoading(true); setError('')
    try {
      const params = filter !== 'all' ? { course: filter } : {}
      const data = await fetchHostel(params)
      setRooms(data)
    } catch {
      setError('Failed to load hostel data. Is the Django server running?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [filter])

  return (
    <div>
      <PageHeader title="Hostel & Accommodation">
        <Badge color="success">On-Campus Living</Badge>
      </PageHeader>

      <div style={{ marginBottom: '1.5rem' }}>
        <Select value={filter} onChange={setFilter}>
          <option value="all">All Courses</option>
          {ALL_COURSES.map(c => <option key={c}>{c}</option>)}
        </Select>
      </div>

      {loading && <Spinner text="Loading hostel rooms…" />}
      {error   && <ErrorBox message={error} onRetry={load} />}

      {!loading && !error && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: '1.25rem' }}>
          {rooms.map(h => <HostelCard key={h.id} room={h} />)}
          {rooms.length === 0 && (
            <p style={{ color: '#5a6370', gridColumn: '1/-1', textAlign: 'center', padding: '2rem' }}>No hostel rooms found for this course.</p>
          )}
        </div>
      )}
    </div>
  )
}

function HostelCard({ room: h }) {
  const pct      = h.availability_pct ?? Math.round((h.available / h.total_rooms) * 100)
  const barColor = pct > 50 ? T.success : pct > 20 ? T.accent : T.danger
  const isGirls  = h.type.toLowerCase().includes('girls')
  const isPG     = h.type.toLowerCase().includes('pg') || h.type.toLowerCase().includes('research')

  return (
    <div style={{ background: '#fff', border: '1px solid #dde2e8', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
      <AccentBar color={isGirls ? 'gold' : isPG ? 'green' : ''} />

      {/* Card header */}
      <div style={{ padding: '18px 18px 10px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 26 }}>{h.icon}</span>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, color: T.brand }}>{h.type}</div>
          <div style={{ fontSize: 12, color: T.textMuted }}>{h.amenities.slice(0, 3).join(' · ')}</div>
        </div>
      </div>

      <div style={{ padding: '0 18px 16px' }}>
        {/* Availability bar */}
        <div style={{ height: 6, background: '#f0f2f4', borderRadius: 3, overflow: 'hidden', margin: '8px 0 4px' }}>
          <div style={{ height: '100%', borderRadius: 3, width: `${pct}%`, background: barColor, transition: 'width 0.6s ease' }} />
        </div>
        <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 10 }}>
          {h.available} / {h.total_rooms} rooms available ({pct}%)
        </div>

        {/* Details */}
        {[
          ['Monthly Rent',  `₹${Number(h.rent).toLocaleString('en-IN')}/month`, null],
          ['Total Rooms',    h.total_rooms, null],
          ['Availability',   h.available > 0 ? `${h.available} rooms free` : 'Waitlist only', h.available > 0 ? T.success : T.danger],
        ].map(([label, value, color]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderTop: '1px solid #f0f2f4', fontSize: 13.5 }}>
            <span style={{ color: T.textMuted }}>{label}</span>
            <span style={{ fontWeight: 500, color: color || T.text }}>{value}</span>
          </div>
        ))}

        {/* Amenity pills */}
        <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {h.amenities.map(a => <Pill key={a} color="green">{a}</Pill>)}
        </div>
      </div>
    </div>
  )
}
