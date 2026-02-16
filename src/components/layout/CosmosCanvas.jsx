import { useEffect, useRef } from 'react'
import { useScrollPosition, useMousePosition, useWindowSize } from '../../hooks/useCustomHooks'
import './CosmosCanvas.css'

const CosmosCanvas = ({ introComplete }) => {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const scrollY = useScrollPosition()
  const mousePosition = useMousePosition()
  const windowSize = useWindowSize()
  const targetGlowRef = useRef(0)
  const currentGlowRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    // Resize canvas
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    // Star particle class
    class Star {
      constructor(x, y, vx, vy, size, isGold) {
        this.x = x
        this.y = y
        this.vx = vx
        this.vy = vy
        this.size = size
        this.isGold = isGold
        this.opacity = 0
        this.maxOp = Math.random() * 0.5 + 0.15
        this.phase = Math.random() * Math.PI * 2
        this.phaseSpeed = Math.random() * 0.012 + 0.004
        this.depth = Math.random() * 0.5 + 0.5
        this.settled = false
      }

      update(mouseX, mouseY, scrollY, width, height) {
        this.x += this.vx
        this.y += this.vy
        this.vx *= 0.998
        this.vy *= 0.998
        this.phase += this.phaseSpeed

        if (Math.abs(this.vx) < 0.06 && Math.abs(this.vy) < 0.06 && !this.settled) {
          this.settled = true
          this.vx = (Math.random() - 0.5) * 0.12
          this.vy = (Math.random() - 0.5) * 0.12
        }

        // Mouse repulsion
        const dx = mouseX - this.x
        const dy = mouseY - (this.y - scrollY * this.depth * 0.06)
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 140 && distance > 0) {
          const force = (140 - distance) / 140 * 0.3
          this.vx -= (dx / distance) * force
          this.vy -= (dy / distance) * force
        }

        // Fade in
        if (this.opacity < this.maxOp) this.opacity += 0.006

        // Wrap around edges
        if (this.x < -30) this.x = width + 30
        if (this.x > width + 30) this.x = -30
        if (this.y < -30) this.y = height + 30
        if (this.y > height + 30) this.y = -30
      }

      draw(ctx, scrollY) {
        const py = this.y - scrollY * this.depth * 0.06
        const opacity = this.opacity * (0.6 + 0.4 * Math.sin(this.phase))
        
        if (opacity <= 0) return

        ctx.beginPath()
        ctx.arc(this.x, py, this.size, 0, Math.PI * 2)
        
        if (this.isGold) {
          ctx.fillStyle = `rgba(201,168,76,${opacity})`
          if (this.size > 1.2) {
            ctx.shadowBlur = 8
            ctx.shadowColor = `rgba(201,168,76,${opacity * 0.35})`
          }
        } else {
          ctx.fillStyle = `rgba(170,170,210,${opacity * 0.45})`
        }
        
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    // Initialize particles when intro completes
    if (introComplete && particlesRef.current.length === 0) {
      const w = canvas.width
      const h = canvas.height
      
      for (let i = 0; i < 90; i++) {
        particlesRef.current.push(new Star(
          Math.random() * w,
          Math.random() * h,
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1,
          Math.random() * 1.4 + 0.3,
          Math.random() > 0.5
        ))
      }
      targetGlowRef.current = 0.06
    }

    // Draw connecting lines
    const drawLines = () => {
      const particles = particlesRef.current
      const w = canvas.width
      const h = canvas.height

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        const ay = a.y - scrollY * a.depth * 0.06
        if (ay < -80 || ay > h + 80) continue

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const by = b.y - scrollY * b.depth * 0.06
          if (by < -80 || by > h + 80) continue

          const dx = a.x - b.x
          const dy = ay - by
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 110) {
            ctx.beginPath()
            ctx.moveTo(a.x, ay)
            ctx.lineTo(b.x, by)
            const opacity = (1 - distance / 110)
            ctx.strokeStyle = a.isGold && b.isGold
              ? `rgba(201,168,76,${opacity * 0.03})`
              : `rgba(160,160,200,${opacity * 0.015})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }

    // Animation loop
    let animationId
    const animate = () => {
      const w = canvas.width
      const h = canvas.height

      ctx.clearRect(0, 0, w, h)

      // Center glow
      currentGlowRef.current += (targetGlowRef.current - currentGlowRef.current) * 0.025
      
      if (currentGlowRef.current > 0.003) {
        const gradient = ctx.createRadialGradient(
          w / 2, h / 2 - scrollY * 0.05, 0,
          w / 2, h / 2 - scrollY * 0.05, 350
        )
        gradient.addColorStop(0, `rgba(201,168,76,${0.1 * currentGlowRef.current})`)
        gradient.addColorStop(0.5, `rgba(201,168,76,${0.03 * currentGlowRef.current})`)
        gradient.addColorStop(1, 'transparent')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, w, h)
      }

      // Update and draw particles
      particlesRef.current.forEach(p => {
        p.update(mousePosition.x, mousePosition.y, scrollY, w, h)
        p.draw(ctx, scrollY)
      })

      // Draw connecting lines
      drawLines()

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [introComplete, scrollY, mousePosition, windowSize])

  return <canvas ref={canvasRef} className="cosmos-canvas" />
}

export default CosmosCanvas
