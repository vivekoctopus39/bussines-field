import { useCallback, useState } from 'react'
import { doorProducts } from '../../data/doorHardware.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import DoorShowcase from './DoorShowcase.jsx'
import ProductCard from './ProductCard.jsx'
import ProductDialog from './ProductDialog.jsx'
import './DoorHardware.css'

/** Door Hardware & Fittings: annotated door, product catalogue and product detail view. */
export default function DoorHardwareSection() {
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section className="door-hw" aria-labelledby="door-hw-title">
      <div className="container">
        <SectionHeading
          id="door-hw-title"
          align="center"
          title={
            <>
              Every fitting <em>in its place</em>
            </>
          }
          text="Ten essential door fittings, shown installed. Select any product to see its materials, sizes and finishes."
        />

        <Reveal>
          <DoorShowcase products={doorProducts} onSelect={setSelected} />
        </Reveal>

        <div className="divider-ornament door-hw__divider" aria-hidden="true">
          <span />
        </div>
        <h3 className="door-hw__subtitle">The Door Hardware Catalogue</h3>

        <ul className="door-hw__grid">
          {doorProducts.map((product, i) => (
            <Reveal as="li" key={product.id} delay={(i % 4) * 80}>
              <ProductCard product={product} onSelect={setSelected} />
            </Reveal>
          ))}
        </ul>
      </div>

      {selected && <ProductDialog key={selected.id} product={selected} onClose={close} />}
    </section>
  )
}
