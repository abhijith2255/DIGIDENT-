import { SITE } from '../data.js'
import { WhatsApp } from './Icons.jsx'

export default function WhatsAppFloat() {
  const href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi Digident, I would like to know more about your courses.')}`
  return (
    <a className="wa-float" href={href} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <span className="wa-tip">Chat with us</span>
      <span className="wa-btn">
        <i className="wa-pulse" />
        <WhatsApp size={32} />
      </span>
    </a>
  )
}
