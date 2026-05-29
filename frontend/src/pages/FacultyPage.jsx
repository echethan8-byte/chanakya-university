import { useState, useEffect, useCallback } from 'react'
import { fetchFaculty } from '../api/api'
import { T } from '../tokens'
import { Badge, Pill, PageHeader, Select, SearchInput, Spinner, ErrorBox } from '../components/UI'

export default function FacultyPage() {
  const [faculty,  setFaculty]  = useState([])
  const [depts,    setDepts]    = useState([])
  const [dept,     setDept]     = useState('all')
  const [search,   setSearch]   = useState('')
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')

  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const params = {}
      if (dept   !== 'all') params.dept   = dept
      if (search.trim())    params.search = search.trim()
      const data = await fetchFaculty(params)
      setFaculty(data)
      // Build dept list on first load
      if (depts.length === 0 && !dept && !search) {
        const unique = [...new Set(data.map(f => f.dept))].sort()
        setDepts(unique)
      }
    } catch {
      setError('Failed to load faculty. Is the Django server running?')
    } finally {
      setLoading(false)
    }
  }, [dept, search])

  // Load all once to get dept list
  useEffect(() => {
    fetchFaculty().then(data => setDepts([...new Set(data.map(f => f.dept))].sort())).catch(() => {})
  }, [])

  useEffect(() => {
    const t = setTimeout(load, 250)   // debounce search
    return () => clearTimeout(t)
  }, [load])

  const initials = (name) => name.split(' ').slice(-2, -1).join('').substring(0, 2).toUpperCase() || name.substring(0, 2).toUpperCase()

  return (
    <div>
      <PageHeader title="Faculty Directory">
        <Badge color="brand">{faculty.length} Faculty Members</Badge>
      </PageHeader>

      <div style={{ display: 'flex', gap: 10, marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <Select value={dept} onChange={setDept}>
          <option value="all">All Departments</option>
          {depts.map(d => <option key={d}>{d}</option>)}
        </Select>
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name…" />
      </div>

      {loading && <Spinner text="Loading faculty…" />}
      {error   && <ErrorBox message={error} onRetry={load} />}

      {!loading && !error && faculty.length === 0 && (
        <p style={{ color: '#5a6370', padding: '2rem', textAlign: 'center' }}>No faculty found for the selected filters.</p>
      )}

      {!loading && !error && faculty.length > 0 && (
        <div style={{ background: '#fff', border: '1px solid #dde2e8', borderRadius: 12, overflow: 'auto', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
          <table>
            <thead>
              <tr style={{ background: T.brand }}>
                {['Name', 'Department', 'Designation', 'Courses', 'Exp.', 'Email'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', fontSize: 13, fontWeight: 500, textAlign: 'left', color: '#fff', letterSpacing: '0.03em', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {faculty.map((f, i) => (
                <tr key={f.id} style={{ borderBottom: '1px solid #dde2e8', background: i % 2 === 0 ? '#fff' : '#fafbfc', transition: 'background 0.15s' }}>
                  {/* Name */}
                  <td style={{ padding: '12px 16px', fontSize: 13.5, whiteSpace: 'nowrap' }}>
                    <span style={{ width: 32, height: 32, borderRadius: '50%', background: '#e8f0f9', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: T.brand, marginRight: 8, verticalAlign: 'middle', flexShrink: 0 }}>
                      {initials(f.name)}
                    </span>
                    {f.name}
                  </td>
                  {/* Dept */}
                  <td style={{ padding: '12px 16px', fontSize: 13.5 }}>{f.dept}</td>
                  {/* Designation */}
                  <td style={{ padding: '12px 16px' }}>
                    <Pill color="blue">{f.designation}</Pill>
                  </td>
                  {/* Courses */}
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {(f.courses || []).map(c => (
                        <Pill key={c}>{c}</Pill>
                      ))}
                    </div>
                  </td>
                  {/* Exp */}
                  <td style={{ padding: '12px 16px', fontSize: 13.5, whiteSpace: 'nowrap' }}>{f.exp}</td>
                  {/* Email */}
                  <td style={{ padding: '12px 16px', color: T.brandMid, fontSize: 12.5 }}>{f.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
