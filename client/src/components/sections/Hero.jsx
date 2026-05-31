import './Hero.css'

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="hero-content">
        <div className="hero-badge reveal">
          <span className="hero-badge-dot" />
          Now onboarding new clients — 2026
        </div>

        <h1 className="hero-title reveal">
          We Build Digital Experiences<br />
          That Feel<br />
          <span className="gradient-text">From The Future.</span>
        </h1>

        <p className="hero-sub reveal reveal-delay-1">
          DREXUMI crafts AI-powered products, SaaS platforms &amp; immersive digital
          experiences that push boundaries and redefine what's possible.
        </p>

        <div className="hero-cta reveal reveal-delay-2">
          <button className="btn-primary" onClick={() => scrollTo('#contact')}>
            <span>Start Your Project →</span>
          </button>
          <button className="btn-outline" onClick={() => scrollTo('#projects')}>
            View Our Work
          </button>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
