import { CONTACT_INFO } from '../../lib/data'
import './Footer.css'

const FOOTER_SERVICES = ['Web Development','App Development','UI/UX Design','Automation & AI','SaaS Platforms','SEO & Performance']
const FOOTER_COMPANY  = ['About','Our Work','Careers','Contact']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">DREXUMI</span>
          <p className="footer-tagline">Crafting the Future of Digital.</p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Services</h4>
            <ul>{FOOTER_SERVICES.map(s => <li key={s}><a href="#">{s}</a></li>)}</ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>{FOOTER_COMPANY.map(c => <li key={c}><a href={c === 'Contact' ? '#contact' : '#'}>{c}</a></li>)}</ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 DREXUMI. All rights reserved.</span>
        <span>{CONTACT_INFO.email}</span>
      </div>
      <div className="footer-bg-text">DREXUMI</div>
    </footer>
  )
}
