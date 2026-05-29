import axios from 'axios'

// In dev, Vite proxies /api → http://127.0.0.1:8000
// In production set VITE_API_BASE in .env  e.g.  VITE_API_BASE=https://api.yourdomain.com
const BASE = import.meta.env.VITE_API_BASE || ''

const client = axios.create({
  baseURL: `${BASE}/api`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// ─── COURSES ────────────────────────────────────────────────────────────────
export const fetchCourses = (params = {}) =>
  client.get('/courses/', { params }).then(r => r.data)

export const fetchCourse = (id) =>
  client.get(`/courses/${id}/`).then(r => r.data)

// ─── FACULTY ────────────────────────────────────────────────────────────────
export const fetchFaculty = (params = {}) =>
  client.get('/faculty/', { params }).then(r => r.data)

export const fetchFacultyMember = (id) =>
  client.get(`/faculty/${id}/`).then(r => r.data)

// ─── HOSTEL ─────────────────────────────────────────────────────────────────
export const fetchHostel = (params = {}) =>
  client.get('/hostel/', { params }).then(r => r.data)

// ─── TRANSPORT ──────────────────────────────────────────────────────────────
export const fetchRoutes = () =>
  client.get('/routes/').then(r => r.data)

export const fetchRoute = (id) =>
  client.get(`/routes/${id}/`).then(r => r.data)

// ─── STATS ──────────────────────────────────────────────────────────────────
export const fetchStats = () =>
  client.get('/stats/').then(r => r.data)

// ─── REGISTRATION ────────────────────────────────────────────────────────────
export const postRegistration = (data) =>
  client.post('/register/', data).then(r => r.data)
