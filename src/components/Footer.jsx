import { SITE } from '../data.js'
import { Instagram, WhatsApp, Mail, Phone, MapPin, ArrowUp } from './Icons.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-cta">
          <div>
            <h3>Ready to build your <span>digital dental</span> career?</h3>
            <p>Message us on WhatsApp for course details, batch dates and fees.</p>
          </div>
          <a className="btn-red" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
            <WhatsApp size={20} /> Chat on WhatsApp
          </a>
        </div>

        <div className="fgrid">
          <div>
            <a href="#top" className="logo">
              <img className="logo-img" src="/images/logo.png" alt="" width="49" height="48" />
              <span className="logo-text"><span className="logo-word">DIGI<b>DENT</b></span><small>Digital Dentistry Training</small></span>
            </a>
            <p>Advanced digital dentistry training institute in Tirur, built for tomorrow's dental professionals.</p>
            <div className="soc">
              <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsApp size={18} /></a>
              <a href={`mailto:${SITE.email}`} aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
          <div>
            <h4>Courses</h4>
            <ul>
              <li><a href="#courses">Diploma in Digital Dentistry</a></li>
              <li><a href="#courses">Guide CAM</a></li>
              <li><a href="#courses">Intraoral Scanning</a></li>
              <li><a href="#courses">3D Printing</a></li>
              <li><a href="#courses">Implant Planning</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#workflow">Learning Path</a></li>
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
          <p>© {new Date().getFullYear()} Digident. All rights reserved.</p>
          <p>Build Your Digital Dental Career.</p>
          <a href="#top" className="totop">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
