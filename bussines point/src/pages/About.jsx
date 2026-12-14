import heroImg from '../assets/images/gallery-02.webp'
import usePageMeta from '../hooks/usePageMeta.js'
import { business, categories } from '../data/site.js'
import { Link } from '../router/Router.jsx'
import PageHero from '../components/sections/PageHero.jsx'
import AboutIntro from '../components/sections/AboutIntro.jsx'
import WhyChooseUs from '../components/sections/WhyChooseUs.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Icon from '../components/ui/Icon.jsx'
import Button from '../components/ui/Button.jsx'
import './pages.css'

const offerings = [
  { icon: 'wrench', title: 'Furniture & Fittings Hardware', text: 'Hardware for furniture, doors, windows and kitchens.', to: '/products' },
  { icon: 'layers', title: 'Plywood & Base Materials', text: 'Plywood, HDMR, MDF, UPVC boards, flush doors, laminates and inner mica.', to: '/products#base-materials' },
  { icon: 'layout', title: 'Modular Kitchens', text: 'From measurement and layout demo to final finishing.', to: '/modular-kitchen' },
  { icon: 'sparkle', title: 'Interior Décor', text: 'Ceiling, wall panelling and flooring products.', to: '/products#ceiling-products' },
]

export default function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'Learn about Business Point, Siliguri — a one point solution for furniture hardware, interior products and modern interior solutions for homes, offices and institutions.',
  })

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            One point. <em>Every interior need.</em>
          </>
        }
        text="Business Point brings furniture hardware, interior products and modern interior solutions together under one roof in Siliguri."
        image={heroImg}
      />

      <AboutIntro showLink={false} />

      <section className="section section--ivory" aria-labelledby="offer-title">
        <div className="container">
          <SectionHeading
            id="offer-title"
            eyebrow="What We Offer"
            title={
              <>
                A complete range for <em>complete interiors</em>
              </>
            }
            text={`From the smallest fitting to the base materials and finishing products, we supply ${categories.length} product categories along with plywood, boards and modular kitchen solutions.`}
          />
          <ul className="offer-grid">
            {offerings.map((o, i) => (
              <Reveal as="li" key={o.title} delay={i * 90}>
                <Link to={o.to} className="offer-card">
                  <span className="offer-card__icon">
                    <Icon name={o.icon} size={26} strokeWidth={1.4} />
                  </span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                  <span className="offer-card__more">
                    Learn more <Icon name="arrowRight" size={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="serve-title">
        <div className="container serve">
          <Reveal className="serve__text">
            <p className="eyebrow">Who We Serve</p>
            <h2 id="serve-title" className="section-heading__title">
              For homeowners, professionals <em>&amp; institutions</em>
            </h2>
            <p>
              We work with homeowners furnishing their spaces, carpenters and interior professionals sourcing
              materials, and organisations fitting out hotels, hospitals, offices, educational institutions and
              commercial spaces.
            </p>
            <p>
              Whatever the size of the project, our focus stays the same: quality products, honest dealing, the best
              price and dependable after-sales service.
            </p>
            <Button to="/applications" variant="dark" icon="arrowRight">
              See Applications
            </Button>
          </Reveal>

          <Reveal className="person-card" delay={120}>
            <span className="person-card__icon">
              <Icon name="user" size={30} strokeWidth={1.4} />
            </span>
            <p className="person-card__label">Your Point of Contact</p>
            <h3 className="person-card__name">{business.contactPerson.name}</h3>
            <p className="person-card__role">Business Point, Siliguri</p>
            <div className="divider-ornament" aria-hidden="true">
              <span />
            </div>
            <div className="person-card__actions">
              <Button href={`tel:${business.contactPerson.tel}`} variant="light" icon="phone" iconPosition="start" className="btn--block">
                {business.contactPerson.display}
              </Button>
              <Button to="/contact" variant="outline-light" icon="arrowRight" className="btn--block">
                Visit the Store
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyChooseUs />
      <CTABand />
    </>
  )
}
