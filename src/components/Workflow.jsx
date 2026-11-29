import { STEPS } from '../data.js'
import { useReveal } from '../hooks.js'

export default function Workflow() {
  const a = useReveal()
  const b = useReveal()
  return (
    <section id="workflow" className="sec bd flow">
      <div className="wrap">
        <div className="head reveal" ref={a} style={{ marginBottom: 80 }}>
          <div className="eyebrow">Learning Path</div>
          <h2 style={{ marginBottom: 0 }}>Seamless Progression</h2>
        </div>
        <div className="steps reveal" ref={b}>
          <div className="line" />
          {STEPS.map(([t, d], i) => (
            <div className="step" key={t}>
              <div className="n">{String(i + 1).padStart(2, '0')}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
