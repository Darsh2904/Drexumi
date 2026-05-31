import { useState } from 'react'
import { CONTACT_INFO } from '../../lib/data'
import './Contact.css'

const SERVICES_LIST = [
  'Web Development', 'App Development', 'UI/UX Design',
  'Automation & AI', 'SaaS Platform', 'Digital Marketing', 'Other'
]

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [msg, setMsg]       = useState('')

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))


  // Formspree direct submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('email', form.email);
      formData.append('service', form.service);
      formData.append('message', form.message);
      const res = await fetch('https://formspree.io/f/xjgzzrzw', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' },
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setMsg('Thank you! Your message has been sent.');
        setForm({ name: '', email: '', service: '', message: '' });
      } else {
        setStatus('error');
        setMsg(data.errors?.[0]?.message || 'Something went wrong.');
      }
    } catch {
      setStatus('error');
      setMsg('Network error. Please try again.');
    }
    setTimeout(() => setStatus('idle'), 6000);
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        {/* Left info */}
        <div className="contact-info">
          <div className="section-label reveal">Get In Touch</div>
          <h2 className="section-title reveal">
            Let's Build Something <span className="gradient-text">Remarkable.</span>
          </h2>
          <p className="section-desc reveal reveal-delay-1">
            Ready to start your next project? Drop us a message and we'll get back within 24 hours.
          </p>
          <div className="contact-details reveal reveal-delay-2">
            {[
              { label: 'Email',    val: CONTACT_INFO.email,    href: `mailto:${CONTACT_INFO.email}` },
              { label: 'Phone',    val: CONTACT_INFO.phone,    href: `tel:${CONTACT_INFO.phone}` },
              { label: 'Founded',  val: CONTACT_INFO.founded,  href: null },
              { label: 'Based In', val: CONTACT_INFO.location, href: null },
            ].map(({ label, val, href }) => (
              <div key={label} className="contact-detail-row">
                <span className="detail-label">{label}</span>
                {href
                  ? <a href={href} className="detail-val link">{val}</a>
                  : <span className="detail-val">{val}</span>
                }
              </div>
            ))}
          </div>
          <div className="social-links reveal reveal-delay-3">
            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="social-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
            <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="social-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>

        {/* Right form */}
        <div className="contact-form-wrap reveal reveal-delay-2">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  className="form-input" name="name" type="text"
                  placeholder="Arjun Mehta" value={form.name}
                  onChange={handleChange} required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  className="form-input" name="email" type="email"
                  placeholder="arjun@company.com" value={form.email}
                  onChange={handleChange} required
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Service Interested In</label>
              <select
                className="form-input form-select" name="service"
                value={form.service} onChange={handleChange}
              >
                <option value="">Select a service...</option>
                {SERVICES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-input form-textarea" name="message"
                placeholder="Tell us about your project..."
                rows={5} value={form.message}
                onChange={handleChange} required
              />
            </div>

            {status === 'success' && <div className="form-alert success">{msg}</div>}
            {status === 'error'   && <div className="form-alert error">{msg}</div>}

            <button
              type="submit" className="form-submit btn-primary"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Sending...' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
