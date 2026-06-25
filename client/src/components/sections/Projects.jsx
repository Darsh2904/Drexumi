import { PROJECTS } from '../../lib/data'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <div className="section-label reveal">Our Work</div>
        <h2 className="section-title reveal">
          Projects That <span className="gradient-text">Define Us.</span>
        </h2>
        <p className="section-desc reveal reveal-delay-1">
          A selection of work we're proud of — from SaaS to Web3 and beyond.
        </p>
      </div>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <div key={p.title} className={`project-card reveal reveal-delay-${i}`}>
            <div className="project-visual" style={{ '--color': p.color }}>
              <div className="project-blob" />
              <div className="project-code">{p.code}</div>
              <div className="project-lines">
                {[...Array(5)].map((_, j) => <div key={j} className="project-line" />)}
              </div>
            </div>
            <div className="project-info">
              <div className="project-tag">{p.tag}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-stack">
                {p.stack.map(item => <span key={item} className="project-chip">{item}</span>)}
              </div>
              <div className="project-footer">
                <span className="project-year">{p.year}</span>
                <div className="project-actions">
                  {p.demoUrl ? (
                    <a className="project-link" href={p.demoUrl} target="_blank" rel="noreferrer">Live Demo →</a>
                  ) : (
                    <span className="project-link project-link-disabled">Not Deployed</span>
                  )}
                  {p.githubUrl ? (
                    <a className="project-link" href={p.githubUrl} target="_blank" rel="noreferrer">GitHub →</a>
                  ) : (
                    <span className="project-link project-link-disabled">No GitHub</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
