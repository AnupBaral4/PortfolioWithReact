import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navigation from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import Hero from '../components/sections/Hero'
import Verse from '../components/sections/Verse'
import About from '../components/sections/About'
import Products from '../components/sections/Products'
import Journal from '../components/sections/Journal'
import Contact from '../components/sections/Contact'

const Home = () => {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        const el = document.querySelector(location.hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [location.hash])

  return (
    <>
      <Navigation />
      <Hero />
      <Verse />
      <About />
      <Products />
      <Journal />
      <Contact />
      <Footer />
    </>
  )
}

export default Home
