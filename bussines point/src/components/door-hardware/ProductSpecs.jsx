import { finishSwatches } from '../../data/doorHardware.js'

function Finishes({ product }) {
  return (
    <ul className="finish-list">
      {product.colours.map((name) => (
        <li key={name}>
          <span className="finish-list__swatch" style={{ background: finishSwatches[name] }} aria-hidden="true" />
          {name}
        </li>
      ))}
      {product.moreColours && <li>and more</li>}
    </ul>
  )
}

/** Specification list shared by the product card and the detail view. */
export default function ProductSpecs({ product }) {
  const { materials, sizes, colours, types, usage } = product
  const rows = [
    usage && ['Usage', usage],
    types && ['Types', types.join(', ')],
    ['Material', materials?.join(', ')],
    ['Sizes', sizes?.join(', ')],
    ['Colours & finishes', colours && <Finishes product={product} />],
  ].filter(Boolean)

  return (
    <dl className="product-specs">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value || <span className="product-specs__ask">On enquiry</span>}</dd>
        </div>
      ))}
    </dl>
  )
}
