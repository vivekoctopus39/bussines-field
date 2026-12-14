import { business, mapEmbedUrl, mapLink, whatsappLink } from '../../data/site.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import ContactForm from './ContactForm.jsx'
import './Contact.css'

export default function ContactSection({ showMap = true, headingLevel = 'h2' }) {
  return (
    <section id="contact" className="section section--ivory contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          as={headingLevel}
          eyebrow="Contact Us"
          title={
            <>
              Let’s Build Your <em>Dream Space</em>
            </>
          }
          text="Visit our store, call us, or send an enquiry — we’ll help you choose the right hardware and materials for your project."
        />

        <div className="contact__grid">
          <Reveal className="contact-card">
            <h3 className="contact-card__name">
              Business <span>Point</span>
            </h3>

            <ul className="contact-card__list">
              <li>
                <span className="contact-card__icon">
                  <Icon name="mapPin" size={20} />
                </span>
                <div>
                  <span className="contact-card__label">Address</span>
                  <address>
                    {business.address.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </div>
              </li>
              <li>
                <span className="contact-card__icon">
                  <Icon name="whatsapp" size={20} />
                </span>
                <div>
                  <span className="contact-card__label">WhatsApp</span>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    {business.whatsapp.display}
                  </a>
                </div>
              </li>
              <li>
                <span className="contact-card__icon">
                  <Icon name="phone" size={20} />
                </span>
                <div>
                  <span className="contact-card__label">Call Us</span>
                  {business.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`}>
                      {p.display}
                    </a>
                  ))}
                </div>
              </li>
              <li>
                <span className="contact-card__icon">
                  <Icon name="user" size={20} />
                </span>
                <div>
                  <span className="contact-card__label">Contact Person</span>
                  <span className="contact-card__person">{business.contactPerson.name}</span>
                  <a href={`tel:${business.contactPerson.tel}`}>{business.contactPerson.display}</a>
                </div>
              </li>
            </ul>

            <div className="contact-card__actions">
              <Button href={whatsappLink()} external variant="whatsapp" icon="whatsapp" iconPosition="start" className="btn--block">
                Chat on WhatsApp
              </Button>
              <Button href={mapLink} external variant="outline-light" icon="arrowUpRight" className="btn--block">
                Get Directions
              </Button>
            </div>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={120}>
            <h3 className="contact__form-title">Send us an enquiry</h3>
            <p className="contact__form-text">Fill in your details and we’ll get back to you.</p>
            <ContactForm />
          </Reveal>
        </div>

        {showMap && (
          <Reveal className="contact__map">
            <iframe
              title="Business Point location on Google Maps"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact__map-card">
              <Icon name="mapPin" size={22} />
              <div>
                <strong>Find us in Siliguri</strong>
                <span>{business.address.short}</span>
              </div>
              <a href={mapLink} target="_blank" rel="noopener noreferrer" className="text-link">
                Open in Maps <Icon name="arrowUpRight" size={15} />
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
