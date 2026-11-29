import { useEffect, useState } from 'react'

const WORD = 'DIGIDENT'.split('')

export default function Preloader() {
  const [pct, setPct] = useState(0)
  const [done, setDone] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const MIN = reduce ? 500 : 2400
    const start = performance.now()
    let loaded = false
    let raf = 0
    let timer = 0
    document.body.style.overflow = 'hidden'

    // wait for the hero image so the reveal never shows an empty hero
    const img = new Image()
    const ok = () => { loaded = true }
    img.onload = ok
    img.onerror = ok
    img.src = '/images/hero-bg.png'
    if (img.complete) ok()

    const finish = () => {
      setDone(true)
      document.body.classList.add('ready')
      document.body.style.overflow = ''
      timer = window.setTimeout(() => setGone(true), 1200)
    }

    const tick = (now) => {
      const t = Math.min((now - start) / MIN, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      const p = Math.min(eased * 100, loaded ? 100 : 90)
      setPct(Math.round(p))
      if (t >= 1 && loaded) {
        setPct(100)
        window.setTimeout(finish, 250)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [])

  if (gone) return null

  return (
    <div className={'pre' + (done ? ' done' : '')} role="status" aria-label="Loading">
      <div className="pre-glow" />
      <div className="pre-in">
        <div className="pre-word" aria-hidden="true">
          {WORD.map((c, i) => (
            <span key={i} className={i >= 4 ? 'red' : ''} style={{ '--i': i }}>{c}</span>
          ))}
        </div>
        <div className="pre-tag">Digital Dentistry Training</div>
        <div className="pre-bar"><i style={{ width: pct + '%' }} /></div>
        <div className="pre-pct">{String(pct).padStart(3, '0')}</div>
      </div>
    </div>
  )
}
