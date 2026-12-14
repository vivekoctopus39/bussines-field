import { useEffect, useRef, useState } from 'react'
import { NavLink } from '../../router/Router.jsx'
import { useRouter } from '../../router/router-context.js'
import { business, navLinks, whatsappLink } from '../../data/site.js'
import Logo from '../ui/Logo.jsx'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import './Header.css'

export default function Header() {
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const panelRef = useRef(null)

  // Solid header once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on route change (adjusting state during render)
  const [lastPath, setLastPath] = useState(path)
  if (path !== lastPath) {
    setLastPath(path)
    setOpen(false)
  }

  // Lock scroll, handle Escape and focus while the mobile menu is open
  useEffect(() => {
    if (!open) return undefined
    document.body.classList.add('no-scroll')
    const toggle = toggleRef.current
    panelRef.current?.querySelector('a')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('no-scroll')
      window.removeEventListener('keydown', onKey)
      toggle?.focus()
    }
  }, [open])

  // Close the menu if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1180px)')
    const onChange = (e) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const solid = scrolled || open

  return (
    <>
    <header className={`site-header ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container site-header__inner">
        <Logo tone={solid ? 'dark' : 'light'} />

        <nav className="site-nav" aria-label="Main navigation">
          <ul className="site-nav__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className="site-nav__link">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Button
            href={whatsappLink()}
            external
            variant={solid ? 'dark' : 'outline-light'}
            size="sm"
            icon="whatsapp"
            iconPosition="start"
            className="site-header__cta"
          >
            WhatsApp Us
          </Button>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu — rendered outside the header so the header's backdrop-filter
          doesn't become the containing block for this fixed panel */}
      <div className={`mobile-menu__backdrop ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <nav aria-label="Mobile navigation">
          <ul className="mobile-menu__list">
            {navLinks.map((link, i) => (
              <li key={link.to} style={{ '--i': i }}>
                <NavLink to={link.to} className="mobile-menu__link">
                  <span>{link.label}</span>
                  <Icon name="arrowRight" size={20} />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <Button href={whatsappLink()} external variant="whatsapp" icon="whatsapp" iconPosition="start" className="btn--block">
            Chat on WhatsApp
          </Button>
          <a className="mobile-menu__phone" href={`tel:${business.phones[0].tel}`}>
            <Icon name="phone" size={18} />
            {business.phones[0].display}
          </a>
          <p className="mobile-menu__address">
            <Icon name="mapPin" size={18} />
            {business.address.short}
          </p>
        </div>
      </div>
    </>
  )
}
