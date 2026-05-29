import { useState, useEffect } from 'react'
import { fetchRoutes, fetchStats } from '../api/api'
import { T } from '../tokens'
import { StatCard, Badge, PageHeader, Spinner, ErrorBox } from '../components/UI'

export default function TransportPage() {
  const [routes,  setRoutes]  = useState([])
  const [stats,   setStats]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')

  const load = async () => {
    setLoading(true); setError('')
    try {
      const [data, st] = await Promise.all([fetchRoutes(), fetchStats()])
      setRoutes(data)
      setStats(st)
    } catch {
      setError('Failed to load transport data. Is the Django server running?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <PageHeader title="Transport & Bus Routes">
        <Badge color="accent">{routes.length} Active Routes</Badge>
      </PageHeader>

      {/* Stats */}
      {stats?.transport && (
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <StatCard icon="🚌" num={stats.transport.buses}           label="Total Buses"       />
          <StatCard icon="🛣️" num={stats.transport.routes}          label="Routes"            />
          <StatCard icon="💺" num={stats.transport.total_capacity}  label="Total Capacity"    />
          <StatCard icon="✅" num={stats.transport.available_seats} label="Available Seats"   />
        </div>
      )}

      {loading && <Spinner text="Loading routes…" />}
      {error   && <ErrorBox message={error} onRetry={load} />}

      {!loading && !error && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {routes.map(r => <RouteCard key={r.id} route={r} />)}
        </div>
      )}
    </div>
  )
}

function RouteCard({ route: r }) {
  const [expanded, setExpanded] = useState(false)

  const totalSeats = (r.buses || []).reduce((s, b) => s + b.seats, 0)
  const leftSeats  = (r.buses || []).reduce((s, b) => s + b.seats_left, 0)
  const fullBuses  = (r.buses || []).filter(b => b.seats_left === 0).length

  return (
    <div style={{ background: '#fff', border: '1px solid #dde2e8', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
      {/* Route header */}
      <div
        style={{ background: T.brand, color: '#fff', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', userSelect: 'none' }}
        onClick={() => setExpanded(p => !p)}
      >
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{r.route_no} — {r.name}</h3>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>
            ⏰ {r.time} &nbsp;·&nbsp; {(r.stops || []).length} stops &nbsp;·&nbsp; {(r.buses || []).length} bus{(r.buses || []).length !== 1 ? 'es' : ''} &nbsp;·&nbsp; {leftSeats}/{totalSeats} seats free
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {fullBuses > 0 && (
            <span style={{ background: 'rgba(168,40,40,0.25)', color: '#ffaaaa', padding: '3px 9px', borderRadius: 20, fontSize: 12 }}>{fullBuses} full</span>
          )}
          <span style={{ fontSize: 18, transition: 'transform 0.2s', transform: expanded ? 'rotate(180deg)' : 'none' }}>⌄</span>
        </div>
      </div>

      {/* Expanded body */}
      {expanded && (
        <div style={{ padding: '16px 20px' }}>
          {/* Stops */}
          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 12, fontWeight: 500, color: T.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Route Stops</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
              {(r.stops || []).map((stop, i) => (
                <span key={stop} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ background: i === (r.stops.length - 1) ? T.brandLight : '#f0f2f4', color: i === (r.stops.length - 1) ? T.brand : T.textMuted, border: `1px solid ${i === (r.stops.length - 1) ? '#b5cce6' : T.border}`, padding: '4px 10px', borderRadius: 20, fontSize: 12.5, fontWeight: i === (r.stops.length - 1) ? 600 : 400 }}>
                    {stop}
                  </span>
                  {i < r.stops.length - 1 && <span style={{ color: T.textLight, fontSize: 12 }}>→</span>}
                </span>
              ))}
            </div>
          </div>

          {/* Buses */}
          <p style={{ fontSize: 12, fontWeight: 500, color: T.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Buses on This Route</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {(r.buses || []).map(b => {
              const pct   = Math.round((b.seats_left / b.seats) * 100)
              const color = b.seats_left === 0 ? T.danger : b.seats_left < 15 ? T.accent : T.success
              return (
                <div key={b.id} style={{ background: '#f4f6f8', border: '1px solid #dde2e8', borderRadius: 10, padding: '10px 16px', minWidth: 160 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: T.brand, marginBottom: 6 }}>🚌 {b.bus_no}</div>
                  <div style={{ height: 5, background: '#e0e4e8', borderRadius: 3, overflow: 'hidden', marginBottom: 5 }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 3, transition: 'width 0.5s' }} />
                  </div>
                  <div style={{ fontSize: 12, color }}>
                    {b.seats_left === 0 ? '❌ Full — Waitlist' : `${b.seats_left} of ${b.seats} seats free`}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
