import { useEffect, useRef, useState, useCallback } from 'react'
import FadeIn from '../ui/FadeIn'

const SIZE = 280
const RINGS = [
  { count: 1, radius: 0, speed: 0, dot: 2.5 },
  { count: 6, radius: 30, speed: 0.005, dot: 1.8 },
  { count: 12, radius: 60, speed: -0.003, dot: 1.5 },
  { count: 18, radius: 90, speed: 0.002, dot: 1.2 },
  { count: 24, radius: 120, speed: -0.0013, dot: 1 },
]

const Verse = () => {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const wrapRef = useRef(null)

  // Init particles once
  useEffect(() => {
    const p = []
    RINGS.forEach((r, ri) => {
      for (let i = 0; i < r.count; i++) {
        const a = (Math.PI * 2 / r.count) * i
        p.push({ ri, a, r: r.radius, s: r.speed, sz: r.dot, x: 0, y: 0, dx: 0, dy: 0 })
      }
    })
    particlesRef.current = p
  }, [])

  // Observe visibility for performance
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !visible) return

    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    canvas.width = SIZE * dpr
    canvas.height = SIZE * dpr
    ctx.scale(dpr, dpr)
    const cx = SIZE / 2, cy = SIZE / 2

    const draw = () => {
      ctx.clearRect(0, 0, SIZE, SIZE)

      // Center glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 45)
      g.addColorStop(0, 'rgba(201,168,76,0.07)')
      g.addColorStop(1, 'transparent')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(cx, cy, 45, 0, Math.PI * 2)
      ctx.fill()

      // Faint static concentric circles
      RINGS.forEach(r => {
        if (r.radius === 0) return
        ctx.beginPath()
        ctx.arc(cx, cy, r.radius, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(201,168,76,0.025)'
        ctx.lineWidth = 0.5
        ctx.stroke()
      })

      const mx = mouseRef.current.x, my = mouseRef.current.y

      // Update particle positions
      particlesRef.current.forEach(p => {
        p.a += p.s
        const tx = cx + Math.cos(p.a) * p.r
        const ty = cy + Math.sin(p.a) * p.r

        // Mouse/touch repulsion
        const ddx = mx - tx, ddy = my - ty
        const d = Math.sqrt(ddx * ddx + ddy * ddy)
        if (d < 60 && d > 0) {
          const f = (60 - d) / 60 * 14
          p.dx -= (ddx / d) * f
          p.dy -= (ddy / d) * f
        }

        // Spring back to formation
        p.dx *= 0.92
        p.dy *= 0.92
        p.x = tx + p.dx
        p.y = ty + p.dy
      })

      // Draw ring polygons (connecting lines)
      RINGS.forEach((ring, ri) => {
        if (ri === 0) return
        const rp = particlesRef.current.filter(p => p.ri === ri)
        ctx.beginPath()
        rp.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y))
        ctx.closePath()
        ctx.strokeStyle = `rgba(201,168,76,${0.04 + ri * 0.015})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      })

      // Draw particles
      particlesRef.current.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2)
        if (p.ri === 0) {
          ctx.fillStyle = 'rgba(201,168,76,0.8)'
          ctx.shadowBlur = 15
          ctx.shadowColor = 'rgba(201,168,76,0.35)'
        } else {
          ctx.fillStyle = 'rgba(201,168,76,0.5)'
        }
        ctx.fill()
        ctx.shadowBlur = 0
      })

      animRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current) }
  }, [visible])

  // Coordinate helper (accounts for CSS scaling)
  const getCoords = useCallback((clientX, clientY) => {
    const c = canvasRef.current
    if (!c) return { x: -1000, y: -1000 }
    const r = c.getBoundingClientRect()
    return {
      x: (clientX - r.left) * (SIZE / r.width),
      y: (clientY - r.top) * (SIZE / r.height)
    }
  }, [])

  return (
    <section className="verse">
      <div className="verse-inner">
        <FadeIn>
          <div className="st">Philosophy</div>
        </FadeIn>
        <FadeIn delay={200}>
          <div className="mandala-wrap" ref={wrapRef}>
            <canvas
              ref={canvasRef}
              className="mandala-canvas"
              onMouseMove={e => { mouseRef.current = getCoords(e.clientX, e.clientY) }}
              onMouseLeave={() => { mouseRef.current = { x: -1000, y: -1000 } }}
              onTouchMove={e => { const t = e.touches[0]; if (t) mouseRef.current = getCoords(t.clientX, t.clientY) }}
              onTouchEnd={() => { mouseRef.current = { x: -1000, y: -1000 } }}
            />
          </div>
        </FadeIn>
        <FadeIn delay={400}>
          <p className="verse-sanskrit">योगः कर्मसु कौशलम्</p>
        </FadeIn>
        <FadeIn delay={600}>
          <p className="verse-roman">Yogah karmasu kaushalam</p>
        </FadeIn>
        <FadeIn delay={700}>
          <div className="verse-line" />
        </FadeIn>
        <FadeIn delay={800}>
          <p className="verse-meaning">"Excellence in action is yoga."</p>
        </FadeIn>
        <FadeIn delay={1000}>
          <p className="verse-source">— Bhagavad Gita 2.50</p>
        </FadeIn>
      </div>
    </section>
  )
}

export default Verse
