import { useLocation, useNavigate } from 'react-router-dom'

const Navigation = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const handleNavClick = (e, hash) => {
    e.preventDefault()
    if (isHome) {
      // On home page, just scroll to the section
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      // On other pages, navigate to home with hash
      navigate('/' + hash)
    }
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  return (
    <>
      <div className="mantra">
        <span>ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः</span>
      </div>
      <nav id="nav">
        <a href="/" className="logo" onClick={handleLogoClick}>
          D<i>.</i>B
        </a>
        <div className="nav-items">
          <a href="/#about" onClick={(e) => handleNavClick(e, '#about')}>About</a>
          <a href="/#products" onClick={(e) => handleNavClick(e, '#products')}>Products</a>
          <a href="/#journal" onClick={(e) => handleNavClick(e, '#journal')}>Journal</a>
          <a href="/#contact" onClick={(e) => handleNavClick(e, '#contact')}>Contact</a>
        </div>
      </nav>
    </>
  )
}

export default Navigation
