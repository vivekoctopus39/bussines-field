import { useEffect, useState } from 'react'
import { whatsappLink } from '../../data/site.js'
import Icon from '../ui/Icon.jsx'
import './FloatingWhatsApp.css'

/** Floating WhatsApp shortcut + back-to-top, shown after the user scrolls. */
export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`floating-actions ${show ? 'is-visible' : ''}`}>
      <button
        type="button"
        className="floating-actions__top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={show ? 0 : -1}
      >
        <Icon name="arrowRight" size={18} className="floating-actions__up" />
      </button>
      <a
        className="floating-actions__wa"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Business Point on WhatsApp"
      >
        <Icon name="whatsapp" size={28} />
        <span className="floating-actions__label">Chat with us</span>
      </a>
    </div>
  )
}
