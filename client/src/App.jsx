import { useEffect } from 'react'
import { useScrollReveal } from './hooks/useScrollReveal'
import { useCursor }       from './hooks/useCursor'

import Navbar        from './components/layout/Navbar'
import Footer        from './components/layout/Footer'
import Hero          from './components/sections/Hero'
import Marquee       from './components/sections/Marquee'
import TechGlobe     from './components/sections/TechGlobe'
import Stats         from './components/sections/Stats'
import Services      from './components/sections/Services'
import Projects      from './components/sections/Projects'
import Process       from './components/sections/Process'
import Why           from './components/sections/Why'
import Pricing       from './components/sections/Pricing'
import Testimonials  from './components/sections/Testimonials'
import FAQ           from './components/sections/FAQ'
import Contact       from './components/sections/Contact'

import './styles/globals.css'

export default function App() {
  useScrollReveal()
  useCursor()

  // Loader hide on mount
  useEffect(() => {
    const loader = document.getElementById('loader')
    if (loader) {
      setTimeout(() => {
        loader.style.opacity = '0'
        loader.style.transition = 'opacity 0.6s ease'
        setTimeout(() => { loader.style.display = 'none' }, 600)
      }, 1800)
    }
  }, [])

  return (
    <>
      {/* Custom cursor */}
      <div className="cursor" />
      <div className="cursor-trail" />

      {/* Loader */}
      <div id="loader" style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        background: '#050505',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 24,
      }}>
        <span style={{
          fontFamily: "'Syne', sans-serif", fontSize: '2.5rem',
          fontWeight: 800, letterSpacing: '0.1em',
          background: 'linear-gradient(135deg, #00E5FF, #4F8CFF, #7B61FF)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>DREXUMI</span>
        <div style={{ width: 180, height: 2, background: 'rgba(255,255,255,0.08)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: '0%',
            background: 'linear-gradient(90deg, #00E5FF, #7B61FF)',
            borderRadius: 99,
            animation: 'loader-fill 1.6s ease forwards',
          }} />
        </div>
        <style>{`
          @keyframes loader-fill { from { width: 0% } to { width: 100% } }
        `}</style>
      </div>

      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <TechGlobe />
        <Stats />
        <Services />
        <Projects />
        <Process />
        <Why />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
