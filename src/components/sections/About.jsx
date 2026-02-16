import FadeIn from '../ui/FadeIn'

const About = () => {
  return (
    <section className="sec" id="about">
      <FadeIn>
        <div className="st">About</div>
        <h2 className="sh">Built with <i>intention.</i></h2>
      </FadeIn>
      
      <div className="ab">
        <div className="ab-text">
          <FadeIn>
            <p>
              I'm a developer based in <strong>Jhapa, Nepal</strong>, building full-stack, AI-integrated web applications with a focus on clarity and functionality.
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <p>
              My path into technology wasn't traditional — it grew from curiosity and a desire to build things that solve real problems. Over time, that curiosity turned into discipline, and discipline into craft.
            </p>
          </FadeIn>
          <FadeIn delay={200}>
            <p>
              Today, I design and ship products using <strong>Laravel, React, Tailwind, and modern AI tools</strong>. I approach every project as a system — structured, intentional, and built to last.
            </p>
          </FadeIn>
          <FadeIn delay={300}>
            <p>
              I believe meaningful work isn't defined by titles or credentials, but by the care and thought behind what you create.
            </p>
          </FadeIn>
          <FadeIn delay={400}>
            <div className="pq">
              <p>"Clarity comes when you find the work that feels natural to build."</p>
            </div>
          </FadeIn>
        </div>
        
        <div>
          <FadeIn>
            <div className="as-block">
              <div className="as-t">Stack</div>
              <div className="as-pills">
                <span className="as-pill">Laravel</span>
                <span className="as-pill">React</span>
                <span className="as-pill">PHP</span>
                <span className="as-pill">Tailwind</span>
                <span className="as-pill">JavaScript</span>
                <span className="as-pill">Supabase</span>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={100}>
            <div className="as-block">
              <div className="as-t">AI Tools</div>
              <div className="as-pills">
                <span className="as-pill">Google AI</span>
                <span className="as-pill">Ollama</span>
                <span className="as-pill">Claude</span>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={200}>
            <div className="as-block">
              <div className="as-t">Focus</div>
              <div className="as-pills">
                <span className="as-pill">Full-Stack Apps</span>
                <span className="as-pill">AI Integration</span>
                <span className="as-pill">Product Design</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

export default About
