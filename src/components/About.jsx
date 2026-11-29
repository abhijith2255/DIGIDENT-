import { useReveal } from '../hooks.js'
import { Globe } from './Icons.jsx'

export default function About() {
  const a = useReveal()
  return (
    <section id="about" className="about">
      <div className="about-box reveal" ref={a}>
        <div className="about-img">
          <img data-parallax src="/images/classroom.webp" alt="Students learning digital dentistry with an instructor" loading="lazy" />
        </div>
        <div className="about-txt">
          <div className="gl"><Globe size={24} /></div>
          <h2>Kerala's Digital Dentistry Training Hub.</h2>
          <p>Digident is a digital dentistry training institute in Tirur, Malappuram, offering advanced training that prepares you for the modern dental industry.</p>
          <p>With hands-on classrooms, regular workshops and certified courses, we help dentists, technicians and students build real, job-ready digital skills with confidence.</p>
        </div>
      </div>
    </section>
  )
}
