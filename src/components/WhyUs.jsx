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
          <p className="lead">We don't just teach software; we train you to be job-ready in a modern digital dental lab or clinic.</p>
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
            <img data-parallax src="/images/about.webp" alt="Students learning digital dentistry with a 3D tooth hologram" loading="lazy" />
          </div>
          <div className="glass">
            <div className="icon-c"><GradCap /></div>
            <div><h4>Certified Training</h4><p>Course completion certificate for every student.</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
