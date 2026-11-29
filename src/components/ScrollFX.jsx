import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// Smooth inertia scrolling + scroll progress + header hide/show + parallax + staggered reveals
export default function ScrollFX() {
  const bar = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const header = document.querySelector('header')
    const heroIn = document.querySelector('.hero-in')
    const par = [...document.querySelectorAll('[data-parallax]')]

    // ---- smooth scroll ----
    let lenis = null
    let raf = 0
    if (!reduce) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      if (!document.body.classList.contains('ready')) lenis.stop() // wait for the preloader
      const loop = (time) => {
        lenis.raf(time)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }
    const mo = new MutationObserver(() => {
      if (document.body.classList.contains('ready')) lenis?.start()
    })
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] })

    // ---- anchor links glide ----
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a || !lenis) return
      const id = a.getAttribute('href')
      const target = id === '#top' || id === '#' ? 0 : document.querySelector(id)
      if (target === null) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: -70, duration: 1.5 })
    }
    document.addEventListener('click', onClick)

    // ---- scroll-linked effects ----
    let last = window.scrollY
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`

      if (header) {
        const dy = y - last
        if (y < 160) header.classList.remove('hide')
        else if (dy > 6) header.classList.add('hide')
        else if (dy < -6) header.classList.remove('hide')
        header.classList.toggle('solid', y > 40)
      }
      last = y

      if (heroIn && y < vh * 1.2) {
        heroIn.style.setProperty('--hy', (y * 0.22).toFixed(1) + 'px')
        heroIn.style.setProperty('--ho', clamp(1 - y / (vh * 0.75), 0, 1).toFixed(3))
      }

      for (const el of par) {
        const r = el.parentElement.getBoundingClientRect()
        if (r.bottom < -100 || r.top > vh + 100) continue
        const off = clamp(-(r.top + r.height / 2 - vh / 2) * 0.09, -46, 46)
        el.style.setProperty('--py', off.toFixed(1) + 'px')
      }
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()

    // ---- staggered reveal for .sr items (delay by order within the batch) ----
    const items = [...document.querySelectorAll('.sr')]
    let io = null
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((i) => i.classList.add('in'))
    } else {
      io = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          visible.forEach((e, i) => {
            e.target.style.transitionDelay = i * 90 + 'ms'
            e.target.classList.add('in')
            io.unobserve(e.target)
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      )
      items.forEach((i) => io.observe(i))
    }

    return () => {
      cancelAnimationFrame(raf)
      lenis?.destroy()
      mo.disconnect()
      io?.disconnect()
      document.removeEventListener('click', onClick)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="progress" aria-hidden="true">
      <i ref={bar} />
    </div>
  )
}
