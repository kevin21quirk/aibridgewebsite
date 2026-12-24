import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/* ── Fibonacci sphere — even particle distribution ── */
function buildSpherePositions(count, radius) {
  const pos = new Float32Array(count * 3)
  const phi = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y  = 1 - (i / (count - 1)) * 2
    const r  = Math.sqrt(Math.max(0, 1 - y * y))
    const th = phi * i
    pos[i * 3]     = Math.cos(th) * r * radius
    pos[i * 3 + 1] = y * radius
    pos[i * 3 + 2] = Math.sin(th) * r * radius
  }
  return pos
}

/* ── Clean soft white dot ── */
function makeDotTex(size = 64) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  const h = size / 2
  const g = ctx.createRadialGradient(h, h, 0, h, h, h)
  g.addColorStop(0,    'rgba(255,255,255,1)')
  g.addColorStop(0.4,  'rgba(255,255,255,0.8)')
  g.addColorStop(1,    'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(c)
}

const N = 6500   // particle count
const R = 1.4    // sphere radius

export default function Sphere3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    /* WebGL is not universal: corporate lockdown browsers, disabled hardware acceleration,
       older devices. Bail out gracefully — the hero copy carries the page on its own. */
    let renderer
    try {
      const probe = document.createElement('canvas')
      if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true })
    } catch {
      return
    }

    const W = el.clientWidth  || window.innerWidth
    const H = el.clientHeight || window.innerHeight

    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    /* ── Scene / Camera ── */
    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100)
    camera.position.z = 4.2

    /* ── Group — sphere dots + logo move together ── */
    const group = new THREE.Group()
    group.position.x = 0.3   // start slightly right of centre
    scene.add(group)

    /* ── Particle cloud ── */
    const orig = buildSpherePositions(N, R)
    const live = new Float32Array(orig)
    const geo  = new THREE.BufferGeometry()
    const buf  = new THREE.BufferAttribute(live, 3)
    buf.setUsage(THREE.DynamicDrawUsage)
    geo.setAttribute('position', buf)

    const dotTex = makeDotTex(64)
    const ptsMat = new THREE.PointsMaterial({
      size:            0.032,
      map:             dotTex,
      transparent:     true,
      alphaTest:       0.001,
      sizeAttenuation: true,
      depthWrite:      false,
      color:           0xffffff,
      opacity:         0.95,
    })
    const pts = new THREE.Points(geo, ptsMat)
    group.add(pts)

    /* ── Mouse ── */
    const mouse  = { x: 0, y: 0 }
    const smooth = { x: 0, y: 0 }
    const onMouse = e => {
      mouse.x =  (e.clientX / window.innerWidth  - 0.5) * 2
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse)

    /* ── Animation loop ── */
    let raf
    const clock = new THREE.Clock()

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const t = clock.getElapsedTime()

      /* Smooth mouse lerp */
      smooth.x += (mouse.x - smooth.x) * 0.05
      smooth.y += (mouse.y - smooth.y) * 0.05

      /* ── Slow autonomous wandering of the whole group ──
         Two overlapping sine waves give organic non-repeating drift */
      group.position.x = 0.3 + Math.sin(t * 0.17) * 0.45 + Math.cos(t * 0.11) * 0.18
      group.position.y =        Math.cos(t * 0.13) * 0.35 + Math.sin(t * 0.08) * 0.12

      /* Particle cloud slow rotation */
      pts.rotation.y = t * 0.09
      pts.rotation.x = t * 0.032

      /* Global breathe */
      const breathe   = 1 + Math.sin(t * 0.65) * 0.022

      /* Mouse stretch — elongate sphere toward cursor */
      const mouseMag  = Math.sqrt(smooth.x * smooth.x + smooth.y * smooth.y)
      const stretch   = mouseMag * 0.38

      for (let i = 0; i < N; i++) {
        const ix = i * 3
        let ox = orig[ix], oy = orig[ix + 1], oz = orig[ix + 2]
        ox *= breathe; oy *= breathe; oz *= breathe
        const align  = ox * smooth.x + oy * smooth.y
        live[ix]     = ox + smooth.x * align * stretch
        live[ix + 1] = oy + smooth.y * align * stretch
        live[ix + 2] = oz * (1 - mouseMag * 0.06)
      }
      buf.needsUpdate = true

      renderer.render(scene, camera)
    }
    tick()

    /* ── Resize ── */
    const onResize = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      geo.dispose(); ptsMat.dispose(); dotTex.dispose()
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div ref={mountRef} style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }} />
  )
}
