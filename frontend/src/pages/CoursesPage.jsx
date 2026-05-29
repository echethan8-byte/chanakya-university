import { useState, useEffect } from 'react'
import { fetchCourses, fetchStats } from '../api/api'
import { T, card } from '../tokens'
import { StatCard, Pill, AccentBar, PageHeader, Select, Spinner, ErrorBox } from '../components/UI'

export default function CoursesPage() {
  const [courses, setCourses]   = useState([])
  const [stats,   setStats]     = useState(null)
  const [filter,  setFilter]    = useState('all')
  const [loading, setLoading]   = useState(true)
  const [error,   setError]     = useState('')

  const load = async () => {
    setLoading(true); setError('')
    try {
      const params = filter !== 'all' ? { type: filter } : {}
      const [data, st] = await Promise.all([fetchCourses(params), fetchStats()])
      setCourses(data)
      setStats(st)
    } catch {
      setError('Failed to load courses. Is the Django server running?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [filter])

  return (
    <div>
      {/* Stats row */}
      {stats && (
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <StatCard icon="🎓" num={stats.courses.total}       label="Total Courses"  />
          <StatCard icon="🏛️" num={stats.courses.departments} label="Departments"    />
          <StatCard icon="🎯" num={stats.courses.ug}          label="UG Programs"    />
          <StatCard icon="📚" num={stats.courses.pg}          label="PG Programs"    />
        </div>
      )}

      <PageHeader title="All Courses">
        <Select value={filter} onChange={setFilter}>
          <option value="all">All Programs</option>
          <option value="UG">UG Only</option>
          <option value="PG">PG Only</option>
        </Select>
      </PageHeader>

      {loading && <Spinner text="Loading courses…" />}
      {error   && <ErrorBox message={error} onRetry={load} />}

      {!loading && !error && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: '1.25rem' }}>
          {courses.map(c => (
            <CourseCard key={c.id} course={c} />
          ))}
          {courses.length === 0 && (
            <p style={{ color: T.textMuted, gridColumn: '1/-1', padding: '2rem', textAlign: 'center' }}>No courses found.</p>
          )}
        </div>
      )}
    </div>
  )
}

function CourseCard({ course: c }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      style={{ ...card, transform: hovered ? 'translateY(-3px)' : 'none', boxShadow: hovered ? '0 6px 24px rgba(0,0,0,0.12)' : card.boxShadow, transition: 'transform 0.2s, box-shadow 0.2s' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AccentBar color={c.type === 'PG' ? 'gold' : ''} />

      <div style={{ width: 44, height: 44, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, marginBottom: '0.9rem', marginTop: 8, background: c.type === 'PG' ? '#fdf4e8' : '#e8f0f9' }}>
        {c.type === 'PG' ? '🎯' : '🎓'}
      </div>

      <h3 style={{ fontSize: '1rem', fontWeight: 600, color: T.brand, marginBottom: 4 }}>{c.name}</h3>
      <p style={{ fontSize: 12, color: T.textLight }}>{c.code} · {c.department}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
        <Pill color={c.type === 'UG' ? 'blue' : 'gold'}>{c.type}</Pill>
        <Pill>⏱ {c.duration}</Pill>
        <Pill>🪑 {c.seats} seats</Pill>
      </div>

      <p style={{ marginTop: 10, fontSize: 12.5, color: T.textMuted }}>
        HoD: <strong>{c.hod}</strong>
      </p>
      {c.specializations?.length > 0 && (
        <p style={{ fontSize: 12, color: T.textLight, marginTop: 6 }}>
          {c.specializations.join(' · ')}
        </p>
      )}
    </div>
  )
}
