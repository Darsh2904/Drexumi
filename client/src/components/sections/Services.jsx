import { SERVICES } from '../../lib/data'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-header">
        <div className="section-label reveal">What We Do</div>
        <h2 className="section-title reveal">
          Services Designed for<br />
          <span className="gradient-text">Maximum Impact.</span>
        </h2>
        <p className="section-desc reveal reveal-delay-1">
          From concept to launch — we cover every layer of the digital stack.
        </p>
      </div>
      <div className="bento-grid">
        {SERVICES.map((service, i) => (
          <div
            key={service.name}
            className={`bento-card reveal ${service.wide ? 'wide' : ''} ${i === 0 ? '' : `reveal-delay-${Math.min(i, 3)}`}`}
          >
            <div className="service-icon">{service.icon}</div>
            <div className="service-content">
              <div className="service-name">{service.name}</div>
              <div className="service-desc">{service.desc}</div>
            </div>
            <div className="service-arrow">↗</div>
          </div>
        ))}
      </div>
    </section>
  )
}
