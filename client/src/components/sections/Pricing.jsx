import { useState } from 'react'
import { PRICING_PLANS, TRUST_ITEMS } from '../../lib/data'
import './Pricing.css'

export default function Pricing() {
  const [mode, setMode] = useState('project') // 'project' | 'retainer'

  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-bg-blob pricing-bg-blob-1" />
      <div className="pricing-bg-blob pricing-bg-blob-2" />

      {/* Header */}
      <div className="pricing-header reveal">
        <div className="section-label" style={{ justifyContent: 'center' }}>Investment</div>
        <h2 className="section-title">
          Simple, Honest{' '}
          <span className="gradient-text">Pricing.</span>
        </h2>
        <p className="section-desc" style={{ margin: '0 auto' }}>
          No hidden fees. No surprises. Just world-class work at transparent rates.
        </p>
      </div>

      {/* Toggle */}
      <div className="pricing-toggle-wrap reveal">
        <span className={`ptgl-label ${mode === 'project' ? 'active' : ''}`}>Per Project</span>
        <button
          className="ptgl-btn"
          onClick={() => setMode(m => m === 'project' ? 'retainer' : 'project')}
          aria-label="Toggle pricing mode"
        >
          <span className={`ptgl-dot ${mode === 'retainer' ? 'right' : ''}`} />
        </button>
        <span className={`ptgl-label ${mode === 'retainer' ? 'active' : ''}`}>
          Monthly Retainer{' '}
          <span className="save-badge">-20%</span>
        </span>
      </div>

      {/* Cards */}
      <div className="pricing-grid reveal" id="p-grid">
        {PRICING_PLANS.map((plan, i) => (
          <div
            key={plan.id}
            className={`p-card ${plan.popular ? 'p-featured' : ''} reveal reveal-delay-${i}`}
          >
            {plan.popular && <div className="popular-badge">★ Most Popular</div>}
            <div className={`p-card-top-line ${plan.color}`} />

            <div className={`p-icon ${plan.color}`}>{plan.icon}</div>
            <h3 className="p-name">{plan.name}</h3>
            <p className="p-desc">{plan.desc}</p>

            <div className="p-price">
              <span className={`p-amount ${plan.color} ${plan.id === 'enterprise' ? 'enterprise' : ''}`}>
                {mode === 'project' ? plan.priceProject : plan.priceRetainer}
              </span>
            </div>
            <div className={`p-period ${plan.color}`}>
              {mode === 'project' ? plan.labelProject : plan.labelRetainer}
            </div>

            <div className="p-divider" />

            <ul className="p-features">
              {plan.features.map(f => (
                <li key={f}>
                  <span className={`p-check ${plan.color}`}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              className={`p-btn p-btn-${plan.btnType}`}
              onClick={scrollToContact}
            >
              {plan.btnText} →
            </button>
          </div>
        ))}
      </div>

      {/* Trust strip */}
      <div className="p-trust-strip reveal">
        {TRUST_ITEMS.map(item => (
          <div key={item.title} className="p-trust-item">
            <span className="p-trust-icon">{item.icon}</span>
            <strong>{item.title}</strong>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
