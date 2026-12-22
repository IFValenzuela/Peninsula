import { Routes, Route, useLocation } from 'react-router-dom'
import { useLayoutEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import VisitBand from './components/VisitBand'
import WhatsAppButton from './components/WhatsAppButton'
import HomePage from './pages/HomePage'
import EquipoPage from './pages/EquipoPage'
import EspecialidadesPage from './pages/EspecialidadesPage'
import TestimoniosPage from './pages/TestimoniosPage'
import ContactoPage from './pages/ContactoPage'
import DoctorPage from './pages/DoctorPage'

// Every page opens at the top, before it is painted (no visible scroll from the old position)
function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Layout({ children }) {
  const { pathname } = useLocation()
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {children}
        {/* The contact page already holds all of this */}
        {pathname !== '/contacto' && <VisitBand />}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/equipo" element={<Layout><EquipoPage /></Layout>} />
        <Route path="/equipo/:slug" element={<Layout><DoctorPage /></Layout>} />
        <Route path="/especialidades" element={<Layout><EspecialidadesPage /></Layout>} />
        <Route path="/testimonios" element={<Layout><TestimoniosPage /></Layout>} />
        <Route path="/contacto" element={<Layout><ContactoPage /></Layout>} />
      </Routes>
    </>
  )
}
