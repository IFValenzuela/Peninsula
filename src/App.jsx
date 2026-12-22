import { useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Header from './components/Header'
import Footer from './components/Footer'
import ActionBar from './components/ActionBar'
import HomePage from './pages/HomePage'
import EquipoPage from './pages/EquipoPage'
import DoctorPage from './pages/DoctorPage'
import EspecialidadesPage from './pages/EspecialidadesPage'
import TestimoniosPage from './pages/TestimoniosPage'
import ContactoPage from './pages/ContactoPage'
import NotFoundPage from './pages/NotFoundPage'
import { SHOW_TESTIMONIALS } from './data/clinic'
import { useReveals } from './hooks/useReveals'

export default function App() {
  const main = useRef(null)
  useReveals(main, useLocation().pathname)
  return (
    <>
      <a href="#contenido" className="skip-link btn btn-blue">Saltar al contenido</a>
      <Header />
      <main ref={main} id="contenido" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/equipo" element={<EquipoPage />} />
          <Route path="/equipo/:slug" element={<DoctorPage />} />
          <Route path="/especialidades" element={<EspecialidadesPage />} />
          {SHOW_TESTIMONIALS && <Route path="/testimonios" element={<TestimoniosPage />} />}
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ActionBar />
      <ScrollToTop />
    </>
  )
}
