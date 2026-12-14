import heroImg from '../../assets/images/hero.webp'
import kitchenThumb from '../../assets/images/kitchen-main.webp'
import { categories, plywoodBrands, applications } from '../../data/site.js'
import { Link } from '../../router/Router.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import './HomeHero.css'

const tickerItems = [
  ...categories.map((c) => c.name),
  'Plywood & Boards',
  'Laminates & Inner Mica',
  'Modular Kitchens',
]

export default function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__media" aria-hidden="true">
        <img src={heroImg} alt="" fetchPriority="high" width="1920" height="1277" />
      </div>
      <div className="home-hero__shade" aria-hidden="true" />

      <div className="container home-hero__inner">
        <div className="home-hero__content">
          <p className="home-hero__kicker">
            <span className="home-hero__dot" /> Furniture Hardware &amp; Interior Products · Siliguri
          </p>
          <h1 id="home-hero-title" className="home-hero__title">
            Everything Interior.
            <span>Under One Roof.</span>
          </h1>
          <p className="home-hero__subtitle">Your Trusted Destination for Furniture Hardware &amp; Interior Décor.</p>
          <p className="home-hero__text">
            Complete interior solutions for homes, offices, hotels, hospitals and institutions.
          </p>
          <div className="home-hero__actions">
            <Button to="/products" icon="arrowRight">
              Explore Products
            </Button>
            <Button to="/contact" variant="outline-light">
              Contact Us
            </Button>
          </div>

          <dl className="home-hero__facts">
            <div>
              <dt>{categories.length}</dt>
              <dd>Product categories</dd>
            </div>
            <div>
              <dt>{plywoodBrands.length}</dt>
              <dd>Plywood brands</dd>
            </div>
            <div>
              <dt>{applications.length}</dt>
              <dd>Space segments served</dd>
            </div>
          </dl>
        </div>

        <Link to="/modular-kitchen" className="home-hero__card">
          <img src={kitchenThumb} alt="Modular kitchen with dark cabinetry and marble island" loading="lazy" />
          <span className="home-hero__card-body">
            <span className="home-hero__card-eyebrow">Our Speciality</span>
            <span className="home-hero__card-title">Modular Kitchens, Perfected.</span>
            <span className="home-hero__card-link">
              Discover <Icon name="arrowUpRight" size={16} />
            </span>
          </span>
        </Link>
      </div>

      <div className="home-hero__ticker" aria-label="What we offer">
        <div className="home-hero__ticker-track">
          {[0, 1].map((dup) => (
            <ul key={dup} aria-hidden={dup === 1 ? true : undefined}>
              {tickerItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
