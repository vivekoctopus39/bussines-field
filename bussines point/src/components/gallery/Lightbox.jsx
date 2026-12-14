import { useEffect, useRef } from 'react'
import Icon from '../ui/Icon.jsx'

/** Accessible full-screen image viewer with keyboard, button and swipe navigation. */
export default function Lightbox({ items, index, onClose, onChange }) {
  const closeRef = useRef(null)
  const touchX = useRef(null)
  const item = items[index]
  const count = items.length

  const prev = () => onChange((index - 1 + count) % count)
  const next = () => onChange((index + 1) % count)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    document.body.classList.add('no-scroll')
    closeRef.current?.focus()
    return () => {
      document.body.classList.remove('no-scroll')
      previouslyFocused?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onChange((index - 1 + count) % count)
      if (e.key === 'ArrowRight') onChange((index + 1) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, count, onClose, onChange])

  // Preload neighbours for instant navigation
  useEffect(() => {
    ;[items[(index + 1) % count], items[(index - 1 + count) % count]].forEach((it) => {
      const img = new Image()
      img.src = it.src
    })
  }, [index, items, count])

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
    touchX.current = null
  }

  // Simple focus trap: keep Tab inside the dialog
  const onKeyDownTrap = (e) => {
    if (e.key !== 'Tab') return
    const focusables = e.currentTarget.querySelectorAll('button')
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.title}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={onKeyDownTrap}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close image viewer">
        <Icon name="close" size={24} />
      </button>

      {count > 1 && (
        <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={prev} aria-label="Previous image">
          <Icon name="chevronLeft" size={26} />
        </button>
      )}

      <figure className="lightbox__figure" key={item.src}>
        <img src={item.src} alt={item.alt} />
        <figcaption className="lightbox__caption">
          <span>
            <strong>{item.title}</strong>
            {item.category && <em> · {item.category}</em>}
          </span>
          <span className="lightbox__count">
            {index + 1} / {count}
          </span>
        </figcaption>
      </figure>

      {count > 1 && (
        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={next} aria-label="Next image">
          <Icon name="chevronRight" size={26} />
        </button>
      )}
    </div>
  )
}
