import { SERVICES } from '../data.js'
import { useReveal } from '../hooks.js'
import { TOOTH_PATH, ChevronRight } from './Icons.jsx'

export default function Courses() {
  const head = useReveal()
  return (
    <section id="courses" className="sec bd" style={{ overflow: 'hidden' }}>
      <div className="blob" style={{ top: 0, right: 0, width: 400, height: 400, background: 'rgba(59,130,246,.05)', filter: 'blur(100px)' }} />
      <div className="wrap" style={{ position: 'relative', zIndex: 10 }}>
        <div className="head reveal" ref={head}>
          <h2>Expertise Across All Indications</h2>
          <p>From single crowns to complex full-arch rehabilitations, our design team covers every indication with precision.</p>
        </div>
        <div className="grid3">
          {SERVICES.map(([title, desc, img]) => (
            <div className="card sr" key={title}>
              <div className="cbg">
                {img ? (
                  <img src={img} alt={title} loading="lazy" />
                ) : (
                  <svg viewBox="0 0 64 64" fill="none" stroke="#3b82f6" strokeWidth="1.4" strokeLinejoin="round">
                    <path d={TOOTH_PATH} />
                  </svg>
                )}
              </div>
              <div className="chev"><ChevronRight /></div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
