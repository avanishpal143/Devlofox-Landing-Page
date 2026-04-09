import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Dock from './components/Dock'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import ParticleCanvas from './components/ParticleCanvas'
import Home from './pages/Home'
import Work from './pages/Work'
import Services from './pages/Services'
import Process from './pages/Process'
import About from './pages/About'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppContent() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Global overlays */}
      <div className="noise-overlay" />
      <ParticleCanvas />
      <Cursor />
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Pages */}
      <main style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/services" element={<Services />} />
          <Route path="/process" element={<Process />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
      <Dock />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
