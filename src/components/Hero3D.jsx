import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const RED = 0xe5323f

function buildTooth(mat) {
  const g = new THREE.Group()

  // Crown: squashed sphere with four cusps and a central fissure
  const crownGeo = new THREE.SphereGeometry(1, 128, 96)
  const pos = crownGeo.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const u = v.y
    const phi = Math.atan2(v.z, v.x)
    let { x, y, z } = v
    x *= 1.18
    z *= 0.98
    if (u < 0) {
      // lower crown narrows toward the neck
      const k = 1 - 0.28 * Math.pow(-u, 1.6)
      x *= k
      z *= k
      y = u * 0.72
    } else {
      const top = THREE.MathUtils.smoothstep(u, 0.15, 1)
      y = u * 0.95 + 0.2 * top * Math.pow(Math.abs(Math.sin(2 * phi)), 1.6)
      y -= 0.34 * THREE.MathUtils.smoothstep(u, 0.78, 1) // fissure
    }
    pos.setXYZ(i, x, y, z)
  }
  crownGeo.computeVertexNormals()
  const crown = new THREE.Mesh(crownGeo, mat)
  g.add(crown)

  // Two curved roots
  const roots = []
  ;[-1, 1].forEach((side) => {
    const geo = new THREE.CylinderGeometry(0.46, 0.015, 1.9, 40, 60, false)
    const p = geo.attributes.position
    for (let i = 0; i < p.count; i++) {
      const t = (0.95 - p.getY(i)) / 1.9 // 0 at top, 1 at tip
      p.setX(i, p.getX(i) + side * (0.08 * t + 0.34 * t * t))
      p.setZ(i, p.getZ(i) + 0.1 * Math.sin(t * Math.PI))
    }
    geo.computeVertexNormals()
    const m = new THREE.Mesh(geo, mat)
    m.position.set(side * 0.42, -1.35, 0)
    g.add(m)
    roots.push(m)
  })

  return { group: g, meshes: [crown, ...roots] }
}

export default function Hero3D() {
  const mount = useRef(null)

  useEffect(() => {
    const el = mount.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0.2, 9)

    // Lights: cool key, red rim from behind
    const key = new THREE.DirectionalLight(0xffffff, 2.2)
    key.position.set(3, 4, 5)
    scene.add(key)
    const rimA = new THREE.PointLight(RED, 60, 20)
    rimA.position.set(-4, 1, -3)
    scene.add(rimA)
    const rimB = new THREE.PointLight(0xff6b78, 35, 20)
    rimB.position.set(4, -2, -2)
    scene.add(rimB)

    // Tooth
    const toothMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3efe8,
      roughness: 0.22,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      sheen: 0.6,
      sheenColor: new THREE.Color(0xffd5d8),
      envMapIntensity: 1.1,
    })
    const tooth = buildTooth(toothMat)
    const wireMat = new THREE.MeshBasicMaterial({
      color: RED,
      wireframe: true,
      transparent: true,
      opacity: 0.035,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    tooth.meshes.forEach((m) => {
      const w = new THREE.Mesh(m.geometry, wireMat)
      w.position.copy(m.position)
      w.scale.setScalar(1.015)
      tooth.group.add(w)
    })
    const rig = new THREE.Group()
    rig.add(tooth.group)
    tooth.group.position.y = 0.5
    scene.add(rig)

    // Orbiting scan rings
    const rings = []
    ;[
      { r: 2.35, tube: 0.012, tilt: [1.2, 0, 0.3], s: 0.35, o: 0.9 },
      { r: 2.8, tube: 0.008, tilt: [0.4, 0.6, 0], s: -0.25, o: 0.55 },
      { r: 3.3, tube: 0.006, tilt: [1.0, -0.5, 0.8], s: 0.18, o: 0.35 },
    ].forEach((c) => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(c.r, c.tube, 8, 220),
        new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: c.o, blending: THREE.AdditiveBlending, depthWrite: false }),
      )
      m.rotation.set(...c.tilt)
      m.userData.s = c.s
      rig.add(m)
      rings.push(m)
    })

    // Scan plane sweeping up and down the tooth
    const scan = new THREE.Group()
    const scanRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.014, 8, 160),
      new THREE.MeshBasicMaterial({ color: 0xff8a93, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }),
    )
    const scanDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.75, 64),
      new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0.1, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }),
    )
    scanRing.rotation.x = scanDisc.rotation.x = Math.PI / 2
    scan.add(scanRing, scanDisc)
    rig.add(scan)

    // Floating particles
    const N = 700
    const pg = new THREE.BufferGeometry()
    const pp = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const r = 3 + Math.random() * 5
      const a = Math.random() * Math.PI * 2
      const b = Math.acos(2 * Math.random() - 1)
      pp[i * 3] = r * Math.sin(b) * Math.cos(a)
      pp[i * 3 + 1] = r * Math.cos(b) * 0.8
      pp[i * 3 + 2] = r * Math.sin(b) * Math.sin(a) - 2
    }
    pg.setAttribute('position', new THREE.BufferAttribute(pp, 3))
    const particles = new THREE.Points(
      pg,
      new THREE.PointsMaterial({ color: 0xff9aa2, size: 0.03, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true }),
    )
    scene.add(particles)

    // Sizing
    const resize = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      camera.position.z = w / h < 0.9 ? 14 : 11.5
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    // Input
    const target = { x: 0, y: 0 }
    const cur = { x: 0, y: 0 }
    const onMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    // Loop (paused when hidden / offscreen)
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 })
    io.observe(el)
    const clock = new THREE.Clock()
    let raf = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible || document.hidden) return
      const t = reduce ? 0 : clock.getElapsedTime()
      cur.x += (target.x - cur.x) * 0.05
      cur.y += (target.y - cur.y) * 0.05
      const scrollY = Math.min(window.scrollY, 900)

      tooth.group.rotation.y = t * 0.45 + cur.x * 0.6 + scrollY * 0.003
      tooth.group.rotation.x = cur.y * 0.18 - 0.08
      tooth.group.position.y = 0.5 + Math.sin(t * 0.9) * 0.12
      rig.position.y = -scrollY * 0.0016
      rig.rotation.z = Math.sin(t * 0.3) * 0.04

      rings.forEach((r, i) => {
        r.rotation.z += r.userData.s * 0.01
        r.rotation.y += r.userData.s * 0.004 * (i + 1)
      })

      const p = (Math.sin(t * 0.8) + 1) / 2
      scan.position.y = THREE.MathUtils.lerp(-1.9, 1.9, p) + 0.5
      const edge = 1 - Math.abs(p - 0.5) * 2 // fade near the ends
      scanRing.material.opacity = 0.25 + edge * 0.7
      scanDisc.material.opacity = 0.03 + edge * 0.1
      const s = 0.55 + Math.sqrt(Math.max(0, 1 - Math.pow((scan.position.y - 0.5) / 2.2, 2))) * 0.6
      scan.scale.set(s, 1, s)

      particles.rotation.y = t * 0.025
      rimA.position.x = -4 + Math.sin(t * 0.6) * 1.5
      rimB.position.y = -2 + Math.cos(t * 0.5) * 1.5

      camera.position.x = cur.x * 0.35
      camera.position.y = 0.2 - cur.y * 0.2
      camera.lookAt(0, 0.1, 0)
      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) o.material.dispose()
      })
      scene.environment?.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="hero3d" ref={mount} aria-hidden="true" />
}
