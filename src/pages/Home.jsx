import Navigation from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Products from '../components/sections/Products'
import Journal from '../components/sections/Journal'
import Contact from '../components/sections/Contact'

const Home = () => {
  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <Products />
      <Journal />
      <Contact />
      <Footer />
    </>
  )
}

export default Home
