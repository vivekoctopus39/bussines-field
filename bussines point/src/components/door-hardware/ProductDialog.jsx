import { useEffect, useRef } from 'react'
import { whatsappLink } from '../../data/site.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import ProductSpecs from './ProductSpecs.jsx'

/** Product detail view. The native <dialog> provides the focus trap and Escape to close. */
export default function ProductDialog({ product, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    document.body.classList.add('no-scroll')
    return () => {
      dialog.close()
      document.body.classList.remove('no-scroll')
      opener?.focus?.({ preventScroll: true })
    }
  }, [])

  const message = `Hello Business Point, I would like to enquire about ${product.name} (Door Hardware). Please share the available options and details.`

  return (
    <dialog
      ref={ref}
      className="door-dialog"
      aria-labelledby="door-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="door-dialog__panel">
        <button type="button" className="door-dialog__close" onClick={onClose} aria-label="Close product details">
          <Icon name="close" size={22} />
        </button>
        <div className="door-dialog__media">
          <img src={product.image} alt={product.imageAlt} width="1000" height="750" />
        </div>
        <div className="door-dialog__body">
          <p className="eyebrow">Door Hardware</p>
          <h3 id="door-dialog-title" className="door-dialog__title">
            {product.name}
          </h3>
          <ProductSpecs product={product} />
          <div className="door-dialog__actions">
            <Button href={whatsappLink(message)} external variant="whatsapp" icon="whatsapp" iconPosition="start">
              Enquire on WhatsApp
            </Button>
            <Button to="/contact" variant="outline" icon="arrowRight">
              Send an Enquiry
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
