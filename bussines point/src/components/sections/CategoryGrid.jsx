import { categories } from '../../data/site.js'
import { Link } from '../../router/Router.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import './CategoryGrid.css'

/** Product category cards — each links to its section on the Products page. */
export default function CategoryGrid() {
  return (
    <section className="section section--ivory categories" aria-labelledby="categories-title">
      <div className="container">
        <div className="categories__head">
          <SectionHeading
            id="categories-title"
            eyebrow="Product Categories"
            title={
              <>
                Crafted fittings &amp; materials for <em>every interior</em>
              </>
            }
            text="From the hinge inside a wardrobe to the floor beneath your feet — explore the categories we bring together under one roof."
          />
          <Reveal className="categories__head-action">
            <Button to="/products" variant="outline" icon="arrowRight">
              View All Products
            </Button>
          </Reveal>
        </div>

        <ul className="categories__grid">
          {categories.map((cat, i) => (
            <Reveal as="li" key={cat.id} delay={(i % 4) * 90} className={`category-card ${i === 0 ? 'category-card--wide' : ''}`}>
              <Link to={`/products#${cat.id}`} className="category-card__link" aria-label={`Explore ${cat.name}`}>
                <div className="category-card__media">
                  <img src={cat.image} alt={cat.imageAlt} loading="lazy" />
                </div>
                <div className="category-card__body">
                  <span className="category-card__index">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="category-card__title">{cat.name}</h3>
                  <p className="category-card__text">{cat.short}</p>
                  <span className="category-card__cta">
                    Explore Products <Icon name="arrowRight" size={16} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
