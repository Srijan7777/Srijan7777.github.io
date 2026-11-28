import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const AMBER = new THREE.Color('#fb923c')
const GOLD = new THREE.Color('#fbbf24')
const RADIUS = 1.7
const TILT = 0.35

// Normal (responsive) motion vs. slow-motion transitions between sphere and scattered.
const SPRING = 0.035
const DAMPING = 0.88
const SLOW_SPRING = 0.0045
const SLOW_DAMPING = 0.94
const SETTLE_MS = 3500 // after reassembling, ease from slow back to normal springiness
const RIPPLE_MS = 1100 // max delay for particles farthest from the click
const JITTER_MS = 300

const REPEL_RADIUS = 0.75 // world units around the cursor
const REPEL_FORCE = 0.06

type Props = {
  animate: boolean
  className?: string
  /** Called when a click flips the swarm between sphere and scattered. */
  onScatterChange?: (scattered: boolean) => void
}

/** Evenly spread points on a unit sphere (Fibonacci lattice). */
function fibonacciSphere(n: number): Float32Array {
  const out = new Float32Array(n * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    out.set([Math.cos(golden * i) * r, y, Math.sin(golden * i) * r], i * 3)
  }
  return out
}

function dotTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.4, 'rgba(255,255,255,0.85)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

const smoothstep = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))

/**
 * Amber particle swarm shaped like a slowly turning sphere. Particles dodge the cursor. A click
 * sends them drifting apart in slow motion — rippling out from the click point — until they fill
 * the hero; the next click draws them back into the sphere the same way.
 */
export function Globe({ animate, className, onScatterChange }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const onChangeRef = useRef(onScatterChange)
  onChangeRef.current = onScatterChange

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return // No WebGL: the hero still works without the globe.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))

    const count = window.innerWidth < 768 ? 900 : 1600
    const unit = fibonacciSphere(count)
    // Slight radial jitter gives the shell some depth instead of a perfect skin.
    const home = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i += 3) {
      const r = RADIUS * (0.96 + Math.random() * 0.08)
      home[i] = unit[i] * r
      home[i + 1] = unit[i + 1] * r
      home[i + 2] = unit[i + 2] * r
    }
    // Scatter destinations in normalised screen space (x, y in -1..1) at a random depth.
    const scatter = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i += 3) {
      scatter[i] = Math.random() * 2 - 1
      scatter[i + 1] = Math.random() * 2 - 1
      scatter[i + 2] = -1.4 + Math.random() * 2.4
    }
    const phase = Float32Array.from({ length: count }, () => Math.random() * Math.PI * 2)
    const delay = new Float32Array(count)

    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    const baseColors = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const tmp = new THREE.Color()
    for (let i = 0; i < count * 3; i += 3) {
      tmp.copy(AMBER).lerp(GOLD, (unit[i + 1] + 1) / 2)
      baseColors.set([tmp.r, tmp.g, tmp.b], i)
    }

    const geo = new THREE.BufferGeometry()
    const posAttr = new THREE.BufferAttribute(pos, 3)
    const colorAttr = new THREE.BufferAttribute(colors, 3)
    geo.setAttribute('position', posAttr)
    geo.setAttribute('color', colorAttr)
    const tex = dotTexture()
    const mat = new THREE.PointsMaterial({
      size: count > 1000 ? 0.06 : 0.075,
      map: tex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    })
    scene.add(new THREE.Points(geo, mat))

    // Dim particles on the far side so the sphere reads as a ball, and dim everything a little
    // while scattered so the hero text stays easy to read.
    let brightness = 1
    const shade = () => {
      for (let i = 0; i < count * 3; i += 3) {
        const depth = Math.min(1, Math.max(0, (pos[i + 2] / RADIUS + 1) / 2))
        const k = (0.18 + 0.82 * depth ** 1.4) * brightness
        colors[i] = baseColors[i] * k
        colors[i + 1] = baseColors[i + 1] * k
        colors[i + 2] = baseColors[i + 2] * k
      }
      colorAttr.needsUpdate = true
    }

    // Visible half-extents of the view at depth z, for spreading particles across the screen.
    const halfAt = (z: number) => {
      const h = (camera.position.z - z) * tanHalfFov
      return [h * camera.aspect, h] as const
    }

    // Target of particle i on the turning, tilted sphere.
    const cosT = Math.cos(TILT), sinT = Math.sin(TILT)
    const sphereTarget = (i: number, angle: number, out: number[]) => {
      const x = home[i], y = home[i + 1], z = home[i + 2]
      const c = Math.cos(angle), s = Math.sin(angle)
      const rx = x * c + z * s
      const rz = -x * s + z * c
      out[0] = rx
      out[1] = y * cosT - rz * sinT
      out[2] = y * sinT + rz * cosT
    }
    // Target of particle i when scattered: its screen-space slot plus a lazy float.
    const scatterTarget = (i: number, t: number, out: number[]) => {
      const z = scatter[i + 2]
      const [hw, hh] = halfAt(z)
      const p = phase[i / 3]
      out[0] = camera.position.x + scatter[i] * hw * 0.98 + Math.sin(t * 0.35 + p) * 0.12
      out[1] = scatter[i + 1] * hh * 0.98 + Math.cos(t * 0.3 + p * 1.3) * 0.12
      out[2] = z
    }

    // Cursor position projected onto a plane near the sphere's front face.
    const ndc = new THREE.Vector2()
    const raycaster = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.8)
    const cursor = new THREE.Vector3()
    let cursorActive = false
    const updateCursor = (clientX: number, clientY: number) => {
      const r = host.getBoundingClientRect()
      ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1)
      raycaster.setFromCamera(ndc, camera)
      cursorActive = raycaster.ray.intersectPlane(plane, cursor) !== null
    }

    let scattered = false
    let modeStart = -Infinity // ms timestamp of the last toggle

    const toggle = (clientX: number, clientY: number) => {
      updateCursor(clientX, clientY)
      const cx = cursorActive ? cursor.x : 0
      const cy = cursorActive ? cursor.y : 0
      // Ripple: particles nearest the click move first.
      let maxD = 0
      for (let i = 0; i < count; i++) {
        const d = Math.hypot(pos[i * 3] - cx, pos[i * 3 + 1] - cy)
        delay[i] = d
        if (d > maxD) maxD = d
      }
      for (let i = 0; i < count; i++) delay[i] = (delay[i] / (maxD || 1)) * RIPPLE_MS + Math.random() * JITTER_MS
      scattered = !scattered
      modeStart = performance.now()
      onChangeRef.current?.(scattered)
    }

    const onPointerMove = (e: PointerEvent) => updateCursor(e.clientX, e.clientY)
    const onPointerLeave = () => (cursorActive = false)
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('a, button, input, [role="menu"]')) return
      const r = host.getBoundingClientRect()
      if (e.clientY < r.top || e.clientY > r.bottom) return
      toggle(e.clientX, e.clientY)
    }

    const t3 = [0, 0, 0]
    let angle = 0
    const clock = new THREE.Clock()
    let t = 0

    const step = () => {
      t += Math.min(clock.getDelta(), 0.05)
      angle += 0.0025
      const now = performance.now()
      const R2 = REPEL_RADIUS * REPEL_RADIUS
      brightness += ((scattered ? 0.62 : 1) - brightness) * 0.02

      for (let n = 0; n < count; n++) {
        const i = n * 3
        const since = now - modeStart - delay[n] // ms since this particle's own turn began
        const moving = since >= 0
        let k: number, damp: number

        if (scattered) {
          if (moving) scatterTarget(i, t, t3)
          else sphereTarget(i, angle, t3)
          k = moving ? SLOW_SPRING : SPRING
          damp = moving ? SLOW_DAMPING : DAMPING
        } else {
          if (moving) sphereTarget(i, angle, t3)
          else scatterTarget(i, t, t3)
          const e = moving ? smoothstep(since / SETTLE_MS) : 0
          k = SLOW_SPRING + (SPRING - SLOW_SPRING) * e
          damp = SLOW_DAMPING + (DAMPING - SLOW_DAMPING) * e
        }

        vel[i] += (t3[0] - pos[i]) * k
        vel[i + 1] += (t3[1] - pos[i + 1]) * k
        vel[i + 2] += (t3[2] - pos[i + 2]) * k

        if (cursorActive && pos[i + 2] > -0.6) {
          const dx = pos[i] - cursor.x
          const dy = pos[i + 1] - cursor.y
          const d2 = dx * dx + dy * dy
          if (d2 < R2 && d2 > 1e-6) {
            const d = Math.sqrt(d2)
            const f = (1 - d / REPEL_RADIUS) * REPEL_FORCE
            vel[i] += (dx / d) * f
            vel[i + 1] += (dy / d) * f
            vel[i + 2] += f * 0.6
          }
        }
        vel[i] *= damp
        vel[i + 1] *= damp
        vel[i + 2] *= damp
        pos[i] += vel[i]
        pos[i + 1] += vel[i + 1]
        pos[i + 2] += vel[i + 2]
      }
      posAttr.needsUpdate = true
      shade()
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host
      if (!w || !h) return
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      // Fit the sphere (plus breathing room) to the narrower side. On wide screens shift the
      // camera left so the sphere sits in the right part of the hero, clear of the text.
      const fit = 2.3 / tanHalfFov
      camera.position.z = camera.aspect < 1 ? fit / camera.aspect : fit
      const [hw] = halfAt(0)
      camera.position.x = w >= 768 ? -hw * 0.42 : 0
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    for (let i = 0; i < count * 3; i += 3) {
      sphereTarget(i, angle, t3)
      pos.set(t3, i)
    }
    shade()
    renderer.render(scene, camera)

    let frame = 0
    let visible = true
    const tick = () => {
      step()
      renderer.render(scene, camera)
      frame = requestAnimationFrame(tick)
    }
    const start = () => {
      if (!frame && animate && visible && !document.hidden) {
        clock.getDelta()
        frame = requestAnimationFrame(tick)
      }
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(host)
    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)

    if (animate) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('pointerdown', onPointerDown)
      document.addEventListener('pointerleave', onPointerLeave)
      window.addEventListener('blur', onPointerLeave)
      start()
    }

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('blur', onPointerLeave)
      geo.dispose()
      mat.dispose()
      tex.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [animate])

  return <div ref={hostRef} aria-hidden="true" className={className} />
}
