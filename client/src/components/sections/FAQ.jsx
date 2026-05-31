import { useState } from 'react'
import { FAQS } from '../../lib/data'
import './FAQ.css'

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="faq-section">
      <div className="faq-header">
        <div className="section-label reveal">Got Questions</div>
        <h2 className="section-title reveal">
          Frequently Asked <span className="gradient-text">Questions.</span>
        </h2>
      </div>
      <div className="faq-list">
        {FAQS.map((item, i) => (
          <div
            key={i}
            className={`faq-item reveal reveal-delay-${Math.min(i, 3)} ${open === i ? 'open' : ''}`}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <div className="faq-q">
              <span>{item.q}</span>
              <div className="faq-icon">{open === i ? '−' : '+'}</div>
            </div>
            <div className="faq-a" style={{ maxHeight: open === i ? '200px' : '0' }}>
              <p className="faq-a-inner">{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
