import heroImg from '../assets/images/cat-furniture.webp'
import usePageMeta from '../hooks/usePageMeta.js'
import { business, categories, whatsappLink } from '../data/site.js'
import PageHero from '../components/sections/PageHero.jsx'
import BaseMaterials from '../components/sections/BaseMaterials.jsx'
import KitchenFeature from '../components/sections/KitchenFeature.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Icon from '../components/ui/Icon.jsx'
import Button from '../components/ui/Button.jsx'
import './pages.css'

export default function Products() {
  usePageMeta({
    title: 'Products',
    description:
      'Explore furniture hardware, door and window hardware, kitchen hardware and accessories, ceiling, wall panelling and flooring products, plus plywood and base materials at Business Point, Siliguri.',
  })

  return (
    <>
      <PageHero
        eyebrow="Products"
        title={
          <>
            Our <em>Product Range</em>
          </>
        }
        text="Furniture hardware, interior products and base materials — everything your interior needs, available under one roof."
        image={heroImg}
        imagePosition="center 40%"
      >
        <Button href="#categories" variant="primary" icon="arrowRight">
          Browse Categories
        </Button>
        <Button href="#base-materials" variant="outline-light">
          Plywood &amp; Materials
        </Button>
      </PageHero>

      <nav className="category-nav" aria-label="Product categories">
        <div className="container">
          <ul className="category-nav__list">
            {categories.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>{c.name}</a>
              </li>
            ))}
            <li>
              <a href="#base-materials">Base Materials</a>
            </li>
          </ul>
        </div>
      </nav>

      <section id="categories" className="section section--paper" aria-label="Product categories">
        <div className="container">
          <div className="product-rows">
            {categories.map((cat, i) => (
              <article key={cat.id} id={cat.id} className={`product-row ${i % 2 ? 'product-row--reverse' : ''}`}>
                <Reveal className="product-row__media">
                  <img src={cat.image} alt={cat.imageAlt} loading="lazy" />
                  <span className="product-row__index">{String(i + 1).padStart(2, '0')}</span>
                </Reveal>
                <Reveal className="product-row__body" delay={100}>
                  <p className="eyebrow">Category {String(i + 1).padStart(2, '0')}</p>
                  <h2 className="product-row__title">{cat.name}</h2>
                  <p className="product-row__text">{cat.description}</p>
                  {!cat.page && (
                    <p className="product-row__note">
                      <Icon name="sparkle" size={16} />
                      Detailed product listings for this category are coming soon. Contact us for the current range and
                      availability.
                    </p>
                  )}
                  <div className="product-row__actions">
                    {cat.page && (
                      <Button to={cat.page} variant="primary" icon="arrowRight">
                        View Products
                      </Button>
                    )}
                    <Button
                      href={whatsappLink(`Hello Business Point, I would like to know about your ${cat.name} range.`)}
                      external
                      variant="dark"
                      icon="whatsapp"
                      iconPosition="start"
                    >
                      Enquire on WhatsApp
                    </Button>
                    <Button href={`tel:${business.phones[0].tel}`} variant="outline" icon="phone" iconPosition="start">
                      Call Us
                    </Button>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BaseMaterials />
      <KitchenFeature />
      <CTABand
        title="Can’t find what you’re looking for?"
        text="Our range keeps growing. Tell us what you need and we’ll help you find the right product."
      />
    </>
  )
}
