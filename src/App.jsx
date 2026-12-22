import { Routes, Route, useLocation } from 'react-router-dom'
import { Suspense, lazy, useLayoutEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import HomePage from './pages/HomePage'
import EquipoPage from './pages/EquipoPage'
import EspecialidadesPage from './pages/EspecialidadesPage'
import TestimoniosPage from './pages/TestimoniosPage'
import ContactoPage from './pages/ContactoPage'
import DoctorPage from './pages/DoctorPage'

// Design proposals under review; see src/versions
const Versions = lazy(() => import('./versions/Index'))
const V1 = lazy(() => import('./versions/V1'))
const V2 = lazy(() => import('./versions/V2'))
const V3 = lazy(() => import('./versions/V3'))
const V4 = lazy(() => import('./versions/V4'))
const V5 = lazy(() => import('./versions/V5'))

// Every page opens at the top, before it is painted (no visible scroll from the old position)
function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Layout({ children }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/equipo" element={<Layout><EquipoPage /></Layout>} />
        <Route path="/equipo/:slug" element={<Layout><DoctorPage /></Layout>} />
        <Route path="/especialidades" element={<Layout><EspecialidadesPage /></Layout>} />
        <Route path="/testimonios" element={<Layout><TestimoniosPage /></Layout>} />
        <Route path="/contacto" element={<Layout><ContactoPage /></Layout>} />
        <Route path="/versiones" element={<Versions />} />
        <Route path="/v1" element={<V1 />} />
        <Route path="/v2" element={<V2 />} />
        <Route path="/v3" element={<V3 />} />
        <Route path="/v4" element={<V4 />} />
        <Route path="/v5" element={<V5 />} />
      </Routes>
      </Suspense>
    </>
  )
}
