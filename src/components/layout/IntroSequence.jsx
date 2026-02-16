import { useEffect, useRef, useState } from 'react'
import './IntroSequence.css'

const IntroSequence = ({ onComplete, onSkip }) => {
  const canvasRef = useRef(null)
  const overlayRef = useRef(null)
  const [phase, setPhase] = useState(0)
  const [time, setTime] = useState(0)
  const [isDone, setIsDone] = useState(false)
  const animationRef = useRef(null)

  // Zoom stars
  const starsRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    const overlay = overlayRef.current
    if (!canvas || !overlay) return

    const ctx = canvas.getContext('2d')
    let animationTime = 0
    let centralRadius = 1.5
    let lightOpacity = 0
    let zoomSpeed = 0

    // Resize canvas
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Initialize zoom stars
    class ZoomStar {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = (Math.random() - 0.5) * 2
        this.y = (Math.random() - 0.5) * 2
        this.z = Math.random() * 3 + 0.5
        this.size = Math.random() * 1.5 + 0.5
        this.isGold = Math.random() > 0.5
      }
      update(speed) {
        this.z -= speed
        if (this.z <= 0.01) this.reset()
      }
      draw() {
        const w = canvas.width
        const h = canvas.height
        const sx = w / 2 + (this.x / this.z) * w * 0.5
        const sy = h / 2 + (this.y / this.z) * h * 0.5
        if (sx < -10 || sx > w + 10 || sy < -10 || sy > h + 10) return

        const s = Math.max(0.3, (1 - this.z / 3.5) * this.size * 2)
        const o = Math.max(0, (1 - this.z / 3.5) * 0.8)
        const px = w / 2 + (this.x / (this.z + 0.05)) * w * 0.5
        const py = h / 2 + (this.y / (this.z + 0.05)) * h * 0.5

        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(sx, sy)
        ctx.strokeStyle = this.isGold
          ? `rgba(201,168,76,${o * 0.6})`
          : `rgba(180,180,220,${o * 0.4})`
        ctx.lineWidth = s * 0.7
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(sx, sy, s, 0, Math.PI * 2)
        ctx.fillStyle = this.isGold
          ? `rgba(201,168,76,${o})`
          : `rgba(180,180,220,${o * 0.7})`
        ctx.fill()
      }
    }

    // Create stars
    for (let i = 0; i < 200; i++) {
      starsRef.current.push(new ZoomStar())
    }

    // Animation loop
    const animate = () => {
      const w = canvas.width
      const h = canvas.height

      animationTime++
      setTime(animationTime)

      // Phase 0-2: Normal intro on black canvas
      if (phase < 3) {
        ctx.fillStyle = '#000'
        ctx.fillRect(0, 0, w, h)

        // Draw zoom stars
        if (phase >= 1) {
          starsRef.current.forEach(s => {
            s.update(zoomSpeed)
            s.draw()
          })
        }

        // Draw the light sphere
        if (lightOpacity > 0 && centralRadius > 0) {
          const g = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, centralRadius)
          g.addColorStop(0, `rgba(255,250,230,${lightOpacity})`)
          g.addColorStop(0.3, `rgba(220,190,120,${lightOpacity * 0.7})`)
          g.addColorStop(0.6, `rgba(201,168,76,${lightOpacity * 0.4})`)
          g.addColorStop(0.85, `rgba(160,120,50,${lightOpacity * 0.15})`)
          g.addColorStop(1, 'transparent')
          ctx.fillStyle = g
          ctx.fillRect(0, 0, w, h)
        }
      }

      // Phase 0: Darkness → tiny light
      if (phase === 0) {
        lightOpacity = Math.min(1, animationTime / 20)
        centralRadius = 2
        if (animationTime > 30) {
          setPhase(1)
          setTime(0)
          animationTime = 0
        }
      }

      // Phase 1: Light grows, zoom stars start
      if (phase === 1) {
        const p = animationTime / 60
        centralRadius = 2 + p * 20
        lightOpacity = 1
        zoomSpeed = 0.005 + p * 0.02
        if (animationTime > 60) {
          setPhase(2)
          setTime(0)
          animationTime = 0
        }
      }

      // Phase 2: Light explodes to full screen
      if (phase === 2) {
        const p = Math.min(1, animationTime / 120)
        const maxR = Math.sqrt(w * w + h * h) / 2
        zoomSpeed = 0.02 + p * 0.08
        centralRadius = 20 + p * p * maxR * 1.5
        lightOpacity = Math.min(1, 0.8 + p * 0.2)

        if (animationTime > 120) {
          setPhase(3)
          setTime(0)
          animationTime = 0
          onComplete() // Everything underneath is now ready
        }
      }

      // Phase 3: Brightness dims — site emerges from the light (1.5s = 90 frames)
      // The overlay becomes a bright wash that fades, revealing everything underneath
      if (phase === 3) {
        const raw = Math.min(1, animationTime / 90)
        const p = -(Math.cos(Math.PI * raw) - 1) / 2 // smooth ease-in-out

        // Fill canvas with bright golden-white that fades out
        ctx.clearRect(0, 0, w, h)
        const brightness = 1 - p
        ctx.fillStyle = `rgba(255,248,220,${brightness})`
        ctx.fillRect(0, 0, w, h)

        // The overlay itself also fades — letting site bleed through
        overlay.style.opacity = brightness
        overlay.style.background = 'transparent'

        if (animationTime > 90) {
          setIsDone(true)
          return
        }
      }

      if (!isDone) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [phase, isDone, onComplete])

  if (isDone) {
    return null
  }

  return (
    <div ref={overlayRef} className="intro-overlay">
      <canvas ref={canvasRef} className="intro-canvas" />
      <button className="skip-btn" onClick={onSkip}>
        Skip
      </button>
    </div>
  )
}

export default IntroSequence
