import { useState } from 'react'
import doorImg from '../../assets/images/door-hardware/door-showcase.webp'

// Inner edge of the label columns, in % of the square stage
const LABEL_EDGE = { left: 20.5, right: 79.5 }

/** Arrow from the label edge to the product, drawn in the 0–100 stage units. */
function Arrow({ marker, active }) {
  const { side, x, y, labelY = y } = marker
  const startX = LABEL_EDGE[side]
  const angle = (Math.atan2(y - labelY, x - startX) * 180) / Math.PI
  const line = `M${startX} ${labelY}L${x} ${y}`
  return (
    <g className={`door-showcase__arrow ${active ? 'is-active' : ''}`}>
      <path className="door-showcase__line-halo" d={line} />
      <path className="door-showcase__line" d={line} />
      <path className="door-showcase__head" d="M0.35 0L-1.5 -0.85L-1.05 0L-1.5 0.85Z" transform={`translate(${x} ${y}) rotate(${angle})`} />
    </g>
  )
}

/** Walnut door with all products fitted; each label opens the product's details. */
export default function DoorShowcase({ products, onSelect }) {
  const [active, setActive] = useState(null)

  return (
    <div className="door-showcase">
      <img
        className="door-showcase__image"
        src={doorImg}
        width="1760"
        height="1320"
        alt="Dark walnut door fitted with ten brass and gold hardware products"
        loading="lazy"
      />
      <div className="door-showcase__stage">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {products.map((p) => (
            <Arrow key={p.id} marker={p.marker} active={active === p.id} />
          ))}
        </svg>
        <ul>
          {products.map((p) => (
            <li
              key={p.id}
              className={`door-showcase__label door-showcase__label--${p.marker.side}`}
              style={{ top: `${p.marker.labelY ?? p.marker.y}%` }}
            >
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => onSelect(p)}
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
              >
                {p.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
