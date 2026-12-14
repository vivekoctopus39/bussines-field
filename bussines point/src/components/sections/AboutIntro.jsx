import aboutImg from '../../assets/images/about.webp'
import detailImg from '../../assets/images/cat-panelling.webp'
import { values } from '../../data/site.js'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import './AboutIntro.css'

export default function AboutIntro({ showLink = true }) {
  return (
    <section className="section section--paper about-intro" aria-labelledby="about-intro-title">
      <div className="container about-intro__grid">
        <Reveal className="about-intro__media">
          <div className="about-intro__img about-intro__img--main">
            <img src={aboutImg} alt="Interior with a deep green feature wall, artwork and wooden furniture" loading="lazy" />
          </div>
          <div className="about-intro__img about-intro__img--detail">
            <img src={detailImg} alt="Fluted wood panelling detail" loading="lazy" />
          </div>
          <div className="about-intro__badge">
            <span className="serif">One Point</span>
            <span>Solution for interiors</span>
          </div>
        </Reveal>

        <div className="about-intro__content">
          <Reveal>
            <p className="eyebrow">About Business Point</p>
            <h2 id="about-intro-title" className="section-heading__title">
              Your One Point Solution for <em>Interior Excellence</em>
            </h2>
            <p className="about-intro__lead">
              Business Point is your destination for furniture hardware, interior products and modern interior
              solutions. We bring together quality products and trusted service for residential, commercial and
              institutional spaces.
            </p>
          </Reveal>

          <Reveal as="ul" className="about-intro__highlights" delay={120}>
            {values.map((v) => (
              <li key={v.title}>
                <span className="about-intro__check">
                  <Icon name="check" size={14} strokeWidth={2.4} />
                </span>
                {v.title}
              </li>
            ))}
          </Reveal>

          {showLink && (
            <Reveal delay={200} className="about-intro__actions">
              <Button to="/about" variant="dark" icon="arrowRight">
                More About Us
              </Button>
              <Button to="/contact" variant="outline">
                Visit Our Store
              </Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
