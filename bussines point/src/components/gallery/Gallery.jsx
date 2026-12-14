import { useCallback, useMemo, useState } from 'react'
import Lightbox from './Lightbox.jsx'
import Reveal from '../ui/Reveal.jsx'
import Icon from '../ui/Icon.jsx'
import './Gallery.css'

/**
 * Reusable masonry gallery with optional category filters and a lightbox.
 *
 * Props
 *  - items:       [{ src, alt, title, category }]
 *  - limit:       show only the first N items
 *  - showFilters: render category filter chips
 */
export default function Gallery({ items, limit, showFilters = false }) {
  const [filter, setFilter] = useState('All')
  const [openIndex, setOpenIndex] = useState(null)

  const filters = useMemo(() => ['All', ...new Set(items.map((i) => i.category).filter(Boolean))], [items])

  const visible = useMemo(() => {
    const list = filter === 'All' ? items : items.filter((i) => i.category === filter)
    return limit ? list.slice(0, limit) : list
  }, [items, filter, limit])

  const close = useCallback(() => setOpenIndex(null), [])

  return (
    <div className="gallery">
      {showFilters && filters.length > 2 && (
        <div className="gallery__filters" role="group" aria-label="Filter gallery by space">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`gallery__filter ${filter === f ? 'is-active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <ul className="gallery__grid" key={filter}>
        {visible.map((item, i) => (
          <Reveal as="li" key={item.src} delay={(i % 3) * 80} className="gallery__item">
            <button
              type="button"
              className="gallery__button"
              onClick={() => setOpenIndex(i)}
              aria-label={`View larger: ${item.title}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span className="gallery__overlay">
                <span className="gallery__meta">
                  {item.category && <span className="gallery__category">{item.category}</span>}
                  <span className="gallery__title">{item.title}</span>
                </span>
                <span className="gallery__zoom">
                  <Icon name="expand" size={18} />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox items={visible} index={openIndex} onClose={close} onChange={setOpenIndex} />
      )}
    </div>
  )
}
