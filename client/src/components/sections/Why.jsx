import { WHY_ITEMS } from '../../lib/data'
import './Why.css'

export default function Why() {
  return (
    <section id="why" className="why-section">
      <div className="why-header">
        <div className="section-label reveal">Why DREXUMI</div>
        <h2 className="section-title reveal">
          What Sets Us <span className="gradient-text">Apart.</span>
        </h2>
        <p className="section-desc reveal reveal-delay-1">
          We don't just build products — we build partnerships that last.
        </p>
      </div>
      <div className="why-grid">
        {WHY_ITEMS.map((item, i) => (
          <div key={item.title} className={`why-card reveal reveal-delay-${Math.min(i, 3)}`}>
            <div className="why-icon">{item.icon}</div>
            <h3 className="why-title">{item.title}</h3>
            <p className="why-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
