import { useState, useEffect } from 'react'
import FadeIn from '../ui/FadeIn'

const Hero = () => {
  const [nepalTime, setNepalTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const time = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kathmandu',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
      setNepalTime(time)
    }
    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="hero">
      <FadeIn>
        <div className="h-tag">Developer · Designer · Nepal</div>
      </FadeIn>
      <FadeIn delay={100}>
        <h1 className="h-name">
          Dipesh<br />
          <i>Baral</i>
        </h1>
      </FadeIn>
      <FadeIn delay={200}>
        <p className="h-desc">
          I design intelligent products that feel simple — and work beautifully.
        </p>
      </FadeIn>
      <FadeIn delay={300}>
        <div className="h-btns">
          <a href="#products" className="hb hb-g">View My Work</a>
          <a href="#contact" className="hb hb-l">Get In Touch</a>
        </div>
      </FadeIn>
      <div className="h-status">
        <div className="h-avail">
          <span className="h-avail-dot" />
          Open to collaborate
        </div>
        {nepalTime && (
          <div className="h-time">
            Jhapa, Nepal — {nepalTime}
          </div>
        )}
      </div>
    </section>
  )
}

export default Hero
