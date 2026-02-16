import FadeIn from '../ui/FadeIn'

const Hero = () => {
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
    </section>
  )
}

export default Hero
