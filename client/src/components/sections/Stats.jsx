import { useEffect, useRef } from 'react'
import { STATS } from '../../lib/data'
import './Stats.css'

function StatCard({ value, suffix, label, delay }) {
  const numRef = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = numRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        let start = 0
        const step = () => {
          start += Math.ceil(value / 60)
          if (start >= value) { el.textContent = value + suffix; return }
          el.textContent = start + suffix
          requestAnimationFrame(step)
        }
        step()
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, suffix])

  return (
    <div className={`stat-card reveal ${delay ? `reveal-delay-${delay}` : ''}`}>
      <div className="stat-number" ref={numRef}>0{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="stats-section">
      <div className="stats-header reveal">
        <div className="section-label">By The Numbers</div>
        <h2 className="section-title">
          Results That Speak<br />
          <span className="gradient-text">For Themselves</span>
        </h2>
      </div>
      <div className="stats-grid">
        {STATS.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i || null} />
        ))}
      </div>
    </section>
  )
}
