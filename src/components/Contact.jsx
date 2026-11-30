import { useState } from 'react'
import { SITE, ENQUIRY_TYPES } from '../data.js'
import { useReveal } from '../hooks.js'
import { Mail, WhatsApp, Phone, MapPin, Send } from './Icons.jsx'

export default function Contact() {
  const a = useReveal()
  const [form, setForm] = useState({ fn: '', ln: '', lab: '', em: '', ty: ENQUIRY_TYPES[0], ms: '' })
  const [link, setLink] = useState(null)
  const [opened, setOpened] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const text = `Hi ${SITE.name} Design Center, I am ${form.fn} ${form.ln}${form.lab ? ' from ' + form.lab : ''}. Email: ${form.em}. Enquiry: ${form.ty}. ${form.ms}`
    const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
    setLink(url)
    // Open WhatsApp right away (this runs inside the click, so popup blockers allow it)
    const w = window.open(url, '_blank')
    if (w) w.opener = null
    setOpened(!!w)
  }

  return (
    <section id="contact" className="contact-sec">
      <div className="wrap">
        <div className="contact reveal" ref={a}>
          <div>
            <h2>Start Scaling Today.</h2>
            <p className="lead" style={{ marginBottom: 40 }}>Ready to send your first case, or want a custom volume quote? Reach out and we will get back to you quickly.</p>
            <div className="cinfo">
              <a className="ci sr" href={`mailto:${SITE.email}`}>
                <div className="ic"><Mail /></div>
                <div><small>Email Us</small><span>{SITE.email}</span></div>
              </a>
              <a className="ci sr" href={`tel:+${SITE.phone2}`}>
                <div className="ic"><Phone /></div>
                <div><small>Call Us</small><span>{SITE.phone2Display}</span></div>
              </a>
              <a className="ci sr" href={`https://wa.me/${SITE.whatsapp}`}>
                <div className="ic wa"><WhatsApp /></div>
                <div><small>WhatsApp Support</small><span>{SITE.whatsappDisplay}</span></div>
              </a>
              <div className="ci sr">
                <div className="ic"><MapPin /></div>
                <div><small>Location</small><span>{SITE.location}</span></div>
              </div>
            </div>
          </div>
          <form onSubmit={submit}>
            <div className="two">
              <div className="fld"><label>First Name</label><input value={form.fn} onChange={set('fn')} required /></div>
              <div className="fld"><label>Last Name</label><input value={form.ln} onChange={set('ln')} /></div>
            </div>
            <div className="fld"><label>Lab/Clinic Name</label><input value={form.lab} onChange={set('lab')} /></div>
            <div className="fld"><label>Email Address</label><input type="email" value={form.em} onChange={set('em')} required /></div>
            <div className="fld" style={{ paddingTop: 8 }}>
              <label>Inquiry Type</label>
              <select value={form.ty} onChange={set('ty')}>
                {ENQUIRY_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="fld"><label>Message</label><textarea value={form.ms} onChange={set('ms')} /></div>
            <button className="btn-red" type="submit">Send Request <Send size={16} /></button>
            {link && (
              <div id="sent">
                {opened ? (
                  <>
                    WhatsApp opened with your request. Press <b>Send</b> there to deliver it.{' '}
                    <a href={link} target="_blank" rel="noreferrer">Didn't open? Tap here →</a>
                  </>
                ) : (
                  <>
                    Almost done!{' '}
                    <a href={link} target="_blank" rel="noreferrer">Tap here to send this on WhatsApp →</a>
                  </>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
