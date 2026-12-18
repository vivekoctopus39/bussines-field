import Icon from '../ui/Icon.jsx'
import ProductSpecs from './ProductSpecs.jsx'

/** Framed catalogue card. The title button stretches over the card, so a click anywhere opens it. */
export default function ProductCard({ product, onSelect }) {
  return (
    <article className="door-card">
      <div className="door-card__media">
        <img src={product.image} alt={product.imageAlt} width="1000" height="750" loading="lazy" />
      </div>
      <div className="door-card__body">
        <h4 className="door-card__title">
          <button type="button" aria-haspopup="dialog" onClick={() => onSelect(product)}>
            {product.name}
          </button>
        </h4>
        <ProductSpecs product={product} />
        <span className="door-card__more" aria-hidden="true">
          View details <Icon name="arrowRight" size={15} />
        </span>
      </div>
    </article>
  )
}
