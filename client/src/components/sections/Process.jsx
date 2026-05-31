import { PROCESS_STEPS } from '../../lib/data'
import './Process.css'

export default function Process() {
  return (
    <section id="process" className="process-section">
      <div className="process-header">
        <div className="section-label reveal">How We Work</div>
        <h2 className="section-title reveal">
          Our Proven <span className="gradient-text">Process.</span>
        </h2>
        <p className="section-desc reveal reveal-delay-1">
          Five phases — from first call to final launch — refined over years of delivery.
        </p>
      </div>
      <div className="process-layout">
        <div className="timeline">
          {PROCESS_STEPS.map((step, i) => (
            <div key={step.num} className={`timeline-item reveal reveal-delay-${Math.min(i,3)}`}>
              <div className="timeline-num">{step.num}</div>
              <div className="timeline-body">
                <div className="timeline-title">{step.title}</div>
                <div className="timeline-desc">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="process-visual reveal reveal-delay-2">
          <div className="process-ring ring-1" />
          <div className="process-ring ring-2" />
          <div className="process-ring ring-3" />
          <div className="process-core">
            <span>DREXUMI</span>
            <small>Process</small>
          </div>
        </div>
      </div>
    </section>
  )
}
