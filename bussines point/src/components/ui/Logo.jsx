import logo from '../../logo.jpeg'
import { Link } from '../../router/Router.jsx'
import './Logo.css'

/**
 * Business Point brand lock-up: the official logo mark (src/logo.jpeg)
 * presented on an ivory badge, with the brand wordmark beside it.
 */
export default function Logo({ tone = 'dark', compact = false, onClick }) {
  return (
    <Link to="/" className={`logo logo--${tone}`} aria-label="Business Point — Home" onClick={onClick}>
      <span className="logo__badge">
        <img src={logo} alt="" width="1280" height="938" />
      </span>
      {!compact && (
        <span className="logo__text">
          <span className="logo__name">
            Business <span className="logo__accent">Point</span>
          </span>
          <span className="logo__sub">Interior Solutions · Siliguri</span>
        </span>
      )}
    </Link>
  )
}
