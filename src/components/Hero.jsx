import { useEffect, useMemo, useRef } from 'react'
import { ArrowRight, Wrench, GradCap, Briefcase } from './Icons.jsx'

export default function Hero() {
  const bg = useRef(null)

  // Floating particles (stable per mount)
  const dots = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        l: Math.random() * 100,
        t: 30 + Math.random() * 70,
        s: 2 + Math.random() * 3,
        d: 6 + Math.random() * 9,
        dl: -Math.random() * 12,
        k: i % 3 === 0 ? 'b' : 'r',
      })),
    [],
  )

  // Parallax: pointer + scroll drive CSS variables
  useEffect(() => {
    const el = bg.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let tx = 0, ty = 0, cx = 0, cy = 0, sy = 0, raf = 0, visible = true
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onScroll = () => { sy = Math.min(window.scrollY, 900) }
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      el.style.setProperty('--px', (cx * -18).toFixed(2) + 'px')
      el.style.setProperty('--py', (cy * -10 + sy * 0.18).toFixed(2) + 'px')
      el.style.setProperty('--fx', (cx * 28).toFixed(2) + 'px')
      el.style.setProperty('--fy', (cy * 16).toFixed(2) + 'px')
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    loop()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section className="hero">
      <div className="hero-bg" ref={bg}>
        <div className="hero-pan">
          <img src="/images/hero-bg.png" alt="Digital dentistry CAD/CAM workspace" fetchpriority="high" />
        </div>
        <div className="hero-glow" />
        <div className="hero-scan" />
        <div className="hero-dots">
          {dots.map((d, i) => (
            <i
              key={i}
              className={d.k}
              style={{ left: d.l + '%', top: d.t + '%', width: d.s, height: d.s, animationDuration: d.d + 's', animationDelay: d.dl + 's' }}
            />
          ))}
        </div>
      </div>
      <div className="hero-in">
        <span className="badge a-up" style={{ '--d': '.1s' }}><span className="ping"></span>Advanced Training · Tirur, Malappuram</span>
        <h1>
          <span className="line a-up" style={{ '--d': '.25s' }}>Build Your</span>
          <span className="line a-up" style={{ '--d': '.4s' }}><span className="grad">Digital Dental</span></span>
          <span className="line a-up" style={{ '--d': '.55s' }}>Career.</span>
        </h1>
        <p className="sub a-up" style={{ '--d': '.75s' }}>
          Hands-on training in digital dentistry for dentists, dental technicians and students. Learn
          CAD/CAM design, scanning and 3D printing from industry practitioners.
        </p>
        <div className="cta a-up" style={{ '--d': '.95s' }}>
          <a href="#contact" className="btn-red">Enquire About Courses <ArrowRight size={16} /></a>
          <a href="#courses" className="btn-ghost">View Courses</a>
        </div>
        <div className="hero-pic a-up" style={{ '--d': '1.05s' }}>
          <img src="/images/hero-bg.png" alt="Digital dentistry CAD/CAM workspace" />
        </div>
        <div className="stat-row">
          <div className="stat a a-up" style={{ '--d': '1.15s' }}><Wrench /><div><small>Workshops</small><b>Hands-on</b></div></div>
          <div className="stat b a-up" style={{ '--d': '1.3s' }}><GradCap /><div><small>Certified</small><b>Course Certificate</b></div></div>
          <div className="stat c a-up" style={{ '--d': '1.45s' }}><Briefcase /><div><small>Placements</small><b>Career Support</b></div></div>
        </div>
      </div>
    </section>
  )
}
