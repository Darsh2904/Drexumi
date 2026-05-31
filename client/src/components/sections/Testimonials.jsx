import { useState } from 'react'
import { TESTIMONIALS } from '../../lib/data'
import './Testimonials.css'

export default function Testimonials() {
  const [idx, setIdx] = useState(0)
  const visible = 3
  const total   = TESTIMONIALS.length

  const prev = () => setIdx(i => (i - 1 + total) % total)
  const next = () => setIdx(i => (i + 1) % total)

  const getCards = () => {
    const cards = []
    for (let i = 0; i < visible; i++) {
      cards.push(TESTIMONIALS[(idx + i) % total])
    }
    return cards
  }

  return (
    <section id="testimonials" className="testi-section">
      <div className="testi-header">
        <div className="section-label reveal">Client Stories</div>
        <h2 className="section-title reveal">
          Trusted by <span className="gradient-text">Builders.</span>
        </h2>
        <div className="testi-controls reveal reveal-delay-1">
          <button className="testi-btn" onClick={prev} aria-label="Previous">←</button>
          <button className="testi-btn" onClick={next} aria-label="Next">→</button>
        </div>
      </div>
      <div className="testi-grid">
        {getCards().map((t, i) => (
          <div key={`${idx}-${i}`} className={`testi-card reveal reveal-delay-${i}`}>
            <div className="testi-quote">"</div>
            <p className="testi-text">{t.quote}</p>
            <div className="testi-author">
              <div className="testi-avatar">{t.avatar}</div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
