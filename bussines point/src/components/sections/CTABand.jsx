import { business, whatsappLink } from '../../data/site.js'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import './CTABand.css'

/** Compact call-to-action band used at the end of inner pages. */
export default function CTABand({
  title = 'Ready to plan your interiors?',
  text = 'Visit our store in Siliguri or send us a message — we’ll help you find the right products for your space.',
  message,
}) {
  return (
    <section className="cta-band" aria-label="Contact Business Point">
      <div className="container">
        <Reveal className="cta-band__inner">
          <div>
            <h2 className="cta-band__title">{title}</h2>
            <p className="cta-band__text">{text}</p>
          </div>
          <div className="cta-band__actions">
            <Button href={whatsappLink(message)} external variant="whatsapp" icon="whatsapp" iconPosition="start">
              WhatsApp Us
            </Button>
            <Button href={`tel:${business.phones[0].tel}`} variant="light" icon="phone" iconPosition="start">
              Call {business.phones[0].display}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
