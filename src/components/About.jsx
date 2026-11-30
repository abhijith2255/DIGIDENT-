import { useReveal } from '../hooks.js'
import { Globe } from './Icons.jsx'

export default function About() {
  const a = useReveal()
  return (
    <section id="about" className="about">
      <div className="about-box reveal" ref={a}>
        <div className="about-img">
          <img data-parallax src="/images/classroom.webp" alt="Dental designer working on a restoration case" loading="lazy" />
        </div>
        <div className="about-txt">
          <div className="gl"><Globe size={24} /></div>
          <h2>Global Reach. Local Focus.</h2>
          <p>DIGIDENT DESIGN CENTER is a dental CAD/CAM design studio in Tirur, Kerala, creating precise digital designs for dental laboratories and dentists.</p>
          <p>With deep design-software expertise and a steady focus on quality, we help practices scale their digital workflow without losing precision.</p>
        </div>
      </div>
    </section>
  )
}
