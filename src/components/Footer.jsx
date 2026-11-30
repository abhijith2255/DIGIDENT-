import { SITE } from '../data.js'
import { Instagram, WhatsApp, Mail, Phone, MapPin, ArrowUp } from './Icons.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-cta">
          <div>
            <h3>Ready to send your <span>first case</span>?</h3>
            <p>Message us on WhatsApp and we will get your design started.</p>
          </div>
          <a className="btn-red" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
            <WhatsApp size={20} /> Chat on WhatsApp
          </a>
        </div>

        <div className="fgrid">
          <div>
            <a href="#top" className="logo brand">
              <img className="logo-img" src="/images/logo.png" alt="" width="49" height="48" />
              <span className="logo-word">DIGI<b>DENT</b></span>
          <span className="brand-sub">Design Center</span>
            </a>
            <p>Your dependable dental CAD/CAM design partner for busy labs and digital-first clinics.</p>
            <div className="soc">
              <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsApp size={18} /></a>
              <a href={`mailto:${SITE.email}`} aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#courses">Crown &amp; Bridge</a></li>
              <li><a href="#courses">Implant Solutions</a></li>
              <li><a href="#courses">Full Arch Design</a></li>
              <li><a href="#courses">Digital Dentures</a></li>
              <li><a href="#courses">Surgical Guides</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#workflow">Our Workflow</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul className="f-contact">
              <li><Phone size={16} /><a href={`tel:+${SITE.whatsapp}`}>{SITE.whatsappDisplay}</a></li>
              <li><Phone size={16} /><a href={`tel:+${SITE.phone2}`}>{SITE.phone2Display}</a></li>
              <li><Mail size={16} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><MapPin size={16} /><span>{SITE.location}</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="f-mark" aria-hidden="true">DIGI<b>DENT</b></div>

      <div className="wrap">
        <div className="copy">
          <p>© {new Date().getFullYear()} Digident Design Center. All rights reserved.</p>
          <p>Designed for Digital Dental Workflows.</p>
          <a href="#top" className="totop">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
