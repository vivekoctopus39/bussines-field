import { useId, useRef, useState } from 'react'
import woodImg from '../../assets/images/materials-wood.webp'
import { otherMaterials, plywoodBrands, plywoodGrades, whatsappLink } from '../../data/site.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import './BaseMaterials.css'

const tabs = [
  { id: 'brands', label: 'Plywood Brands' },
  { id: 'grades', label: 'Plywood Grades' },
  { id: 'other', label: 'Other Materials' },
]

export default function BaseMaterials() {
  const [active, setActive] = useState('brands')
  const baseId = useId()
  const tabRefs = useRef([])

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern)
  const onKeyDown = (e, index) => {
    let next = null
    if (e.key === 'ArrowRight') next = (index + 1) % tabs.length
    if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = tabs.length - 1
    if (next !== null) {
      e.preventDefault()
      setActive(tabs[next].id)
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <section id="base-materials" className="section materials" aria-labelledby="materials-title">
      <div className="materials__bg" aria-hidden="true">
        <img src={woodImg} alt="" loading="lazy" />
      </div>

      <div className="container">
        <SectionHeading
          id="materials-title"
          tone="light"
          align="center"
          eyebrow="Furniture Base Materials"
          title={
            <>
              The foundation of <em>every fine piece</em>
            </>
          }
          text="Strong furniture starts with the right board. Choose from trusted plywood brands, the right grade for each space, and a complete range of boards, doors and surface finishes."
        />

        <Reveal className="materials__tabs" role="tablist" aria-label="Furniture base materials">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={active === tab.id ? 0 : -1}
              className={`materials__tab ${active === tab.id ? 'is-active' : ''}`}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {tab.label}
            </button>
          ))}
        </Reveal>

        <div
          role="tabpanel"
          id={`${baseId}-panel-brands`}
          aria-labelledby={`${baseId}-tab-brands`}
          hidden={active !== 'brands'}
          className="materials__panel"
        >
          <ul className="materials__brands">
            {plywoodBrands.map((brand) => (
              <li key={brand} className="brand-tile">
                <span className="brand-tile__label">Plywood</span>
                <span className="brand-tile__name">{brand}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel-grades`}
          aria-labelledby={`${baseId}-tab-grades`}
          hidden={active !== 'grades'}
          className="materials__panel"
        >
          <ul className="materials__grades">
            {plywoodGrades.map((g) => (
              <li key={g.code} className="grade-card">
                <span className="grade-card__code">{g.code}</span>
                <span className="grade-card__name">{g.name}</span>
                <p className="grade-card__use">{g.use}</p>
              </li>
            ))}
          </ul>
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel-other`}
          aria-labelledby={`${baseId}-tab-other`}
          hidden={active !== 'other'}
          className="materials__panel"
        >
          <ul className="materials__other">
            {otherMaterials.map((m, i) => (
              <li key={m.name} className="material-tile">
                <span className="material-tile__index">{String(i + 1).padStart(2, '0')}</span>
                <span className="material-tile__name">{m.name}</span>
                <span className="material-tile__note">{m.note}</span>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="materials__footer">
          <p>Need help choosing the right board or grade for your project? Our team will guide you.</p>
          <Button
            href={whatsappLink('Hello Business Point, I would like to enquire about plywood and base materials.')}
            external
            variant="light"
            icon="whatsapp"
            iconPosition="start"
          >
            Enquire on WhatsApp
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
