import { Link } from '../../router/Router.jsx'
import { business, categories, navLinks, whatsappLink, mapLink } from '../../data/site.js'
import Logo from '../ui/Logo.jsx'
import Icon from '../ui/Icon.jsx'
import './Footer.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo tone="light" />
            <p>{business.shortDescription}</p>
            <p className="site-footer__tagline serif">Everything Interior. Under One Roof.</p>
          </div>

          <nav aria-label="Footer quick links">
            <h3 className="site-footer__title">Quick Links</h3>
            <ul className="site-footer__list">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer product categories">
            <h3 className="site-footer__title">Product Categories</h3>
            <ul className="site-footer__list">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to={`/products#${c.id}`}>{c.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/products#base-materials">Plywood &amp; Base Materials</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="site-footer__title">Get in Touch</h3>
            <ul className="site-footer__contact">
              <li>
                <Icon name="mapPin" size={18} />
                <a href={mapLink} target="_blank" rel="noopener noreferrer">
                  {business.address.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </a>
              </li>
              <li>
                <Icon name="whatsapp" size={18} />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  {business.whatsapp.display} <small>(WhatsApp)</small>
                </a>
              </li>
              {business.phones.map((p) => (
                <li key={p.tel}>
                  <Icon name="phone" size={18} />
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                </li>
              ))}
              <li>
                <Icon name="user" size={18} />
                <span>
                  {business.contactPerson.name}
                  <a href={`tel:${business.contactPerson.tel}`}>{business.contactPerson.display}</a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {YEAR} Business Point, Siliguri. All rights reserved.
          </p>
          <p>Furniture Hardware · Interior Décor · Modular Kitchens</p>
        </div>
      </div>
    </footer>
  )
}
