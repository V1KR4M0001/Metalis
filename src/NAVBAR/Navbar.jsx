import { useEffect, useState } from 'react'

const links = [
  { label: 'Products', href: '#products' },
  { label: 'Projects', href: '#projects' },
  { label: <>Quality <span className="navbar__amp">&amp;</span><br /> Manufacturing</>, href: '#why-matalis' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ isProductPage = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 24)

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const getHref = (href) => (isProductPage ? `/${href}` : href)

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}${isProductPage ? ' site-header--product' : ''}`}>
      <nav className="navbar" aria-label="Main navigation">
        <a className="navbar__brand" href={getHref('#home')} onClick={closeMenu} aria-label="Metalis home">
          <img
            className="navbar__logo"
            src="/metalis-logo-new.png"
            alt="Metalis — The Future of Modular Living"
            width="1246"
            height="432"
          />
        </a>

        <button
          className={`navbar__toggle${menuOpen ? ' navbar__toggle--open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className={`navbar__content${menuOpen ? ' navbar__content--open' : ''}`} id="navbar-links">
          <div className="navbar__links">
            {links.map(({ label, href }) => (
              <a
                className="navbar__link"
                href={getHref(href)}
                key={href}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </div>
          <a className="navbar__location" href={getHref('#gallery')} onClick={closeMenu} aria-label="View the Metalis gallery">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
              <circle cx="9" cy="10" r="1.5" />
              <path d="m20.5 15-5-5-8 9.5" />
            </svg>
            <span className="navbar__location-label">Gallery</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
