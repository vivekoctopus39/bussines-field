import { Link } from '../../router/Router.jsx'
import Icon from '../ui/Icon.jsx'
import './PageHero.css'

/** Banner for inner pages: background image, breadcrumb, title and intro. */
export default function PageHero({ eyebrow, title, text, image, imagePosition = 'center', children }) {
  return (
    <section className="page-hero">
      <div className="page-hero__media" aria-hidden="true">
        <img src={image} alt="" fetchPriority="high" style={{ objectPosition: imagePosition }} />
      </div>
      <div className="container page-hero__inner">
        <nav className="page-hero__crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-current="page">
              <Icon name="chevronRight" size={14} />
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 className="page-hero__title">{title}</h1>
        {text && <p className="page-hero__text">{text}</p>}
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
    </section>
  )
}
