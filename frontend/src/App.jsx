import { useState } from 'react'
import { T } from './tokens'

import Header   from './components/Header'
import Hero     from './components/Hero'
import RegModal from './components/RegModal'
import { Toast } from './components/UI'

import CoursesPage   from './pages/CoursesPage'
import FacultyPage   from './pages/FacultyPage'
import HostelPage    from './pages/HostelPage'
import TransportPage from './pages/TransportPage'

export default function App() {
  const [page,      setPage]      = useState('courses')
  const [showModal, setShowModal] = useState(true)
  const [toast,     setToast]     = useState({ msg: '', type: 'success' })

  const showToast = (msg, type = 'success') => setToast({ msg, type })
  const hideToast = () => setToast({ msg: '', type: 'success' })

  const openReg  = () => setShowModal(true)
  const closeReg = () => setShowModal(false)

  const pages = { courses: CoursesPage, faculty: FacultyPage, hostel: HostelPage, transport: TransportPage }
  const PageComponent = pages[page]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: T.bg }}>

      {/* Registration modal */}
      {showModal && (
        <RegModal
          onClose={closeReg}
          onSuccess={(msg) => { closeReg(); showToast(msg) }}
        />
      )}

      {/* Toast notification */}
      <Toast msg={toast.msg} type={toast.type} onHide={hideToast} />

      {/* Header */}
      <Header page={page} setPage={setPage} onRegister={openReg} />

      {/* Hero — only on courses page */}
      {page === 'courses' && <Hero onRegister={openReg} />}

      {/* Main content */}
      <main id="courses" style={{ flex: 1, padding: '2rem', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <PageComponent />
      </main>

      {/* Footer */}
      <footer style={{ background: T.brand, color: 'rgba(255,255,255,0.65)', textAlign: 'center', padding: '1.2rem 2rem', fontSize: 13 }}>
        <strong style={{ color: 'rgba(255,255,255,0.9)' }}>Chanakya University</strong>
        &nbsp;—&nbsp; Inquiry Portal &nbsp;|&nbsp;
        © 2026 All rights reserved &nbsp;|&nbsp;
        admissions@chanakyauni.edu &nbsp;|&nbsp;
        +91 80 1234 5678
      </footer>
    </div>
  )
}
