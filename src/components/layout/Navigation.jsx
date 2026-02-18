import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Navigation = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Scroll listener for nav background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [location])

  const handleNavClick = (e, hash) => {
    e.preventDefault()
    setMenuOpen(false)
    if (isHome) {
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/' + hash)
    }
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  const navLinks = [
    { hash: '#about', label: 'About' },
    { hash: '#products', label: 'Products' },
    { hash: '#journal', label: 'Journal' },
    { hash: '#contact', label: 'Contact' },
  ]

  return (
    <>
      <div className="mantra">
        <span>ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः</span>
      </div>
      <nav id="nav" className={`${scrolled ? 'solid' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <a href="/" className="logo" onClick={handleLogoClick}>
          D<i>.</i>B
        </a>
        <div className="nav-items">
          {navLinks.map(l => (
            <a key={l.hash} href={`/${l.hash}`} onClick={(e) => handleNavClick(e, l.hash)}>
              {l.label}
            </a>
          ))}
        </div>
        <button
          className={`nav-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      <div className={`nav-mobile ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(l => (
          <a key={l.hash} href={`/${l.hash}`} onClick={(e) => handleNavClick(e, l.hash)}>
            {l.label}
          </a>
        ))}
      </div>
    </>
  )
}

export default Navigation
