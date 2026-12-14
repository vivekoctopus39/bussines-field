import logo from '../../logo.jpeg'
import { values, whatsappLink } from '../../data/site.js'
import Reveal from '../ui/Reveal.jsx'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import './WhyChooseUs.css'

export default function WhyChooseUs() {
  return (
    <section className="section section--ivory why" aria-labelledby="why-title">
      <div className="container why__grid">
        <Reveal className="why__intro">
          <div className="why__seal" aria-hidden="true">
            <img src={logo} alt="" />
          </div>
          <p className="eyebrow">Why Choose Us</p>
          <h2 id="why-title" className="section-heading__title">
            Our promise, <em>in every fitting</em>
          </h2>
          <p className="why__text">
            Every customer — whether furnishing a single room or fitting out an entire building — receives the same
            commitment to quality, honesty and service.
          </p>
          <div className="divider-ornament why__divider" aria-hidden="true">
            <span />
          </div>
          <Button href={whatsappLink()} external variant="dark" icon="whatsapp" iconPosition="start">
            Talk to Our Team
          </Button>
        </Reveal>

        <ul className="why__list">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={(i % 3) * 90} className="why-item">
              <span className="why-item__icon">
                <Icon name={v.icon} size={28} strokeWidth={1.4} />
              </span>
              <h3 className="why-item__title">{v.title}</h3>
              <p className="why-item__text">{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
