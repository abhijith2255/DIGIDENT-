import { FEATURES } from '../data.js'
import { useReveal } from '../hooks.js'
import { CircleCheck, GradCap } from './Icons.jsx'

export default function WhyUs() {
  const a = useReveal()
  const b = useReveal()
  return (
    <section className="why">
      <div className="why-row">
        <div className="reveal" ref={a}>
          <h2>Why DIGIDENT?</h2>
          <p className="lead">We do more than process files. We work alongside your lab as a dependable extension of your in-house team.</p>
          <div className="feats">
            {FEATURES.map(([t, d]) => (
              <div className="feat sr" key={t}>
                <div className="tick"><CircleCheck size={16} /></div>
                <div><h4>{t}</h4><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal" ref={b}>
          <div className="visual">
            <img data-parallax src="/images/about.webp" alt="Dental design team reviewing a 3D tooth model" loading="lazy" />
          </div>
          <div className="glass">
            <div className="icon-c"><GradCap /></div>
            <div><h4>Confidential &amp; Secure</h4><p>Your files and patient data are handled with care.</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
