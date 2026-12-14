import { Link } from '../../router/Router.jsx'
import Icon from './Icon.jsx'

/**
 * Button / link-button.
 *  - `to`   → internal route (client-side navigation)
 *  - `href` → external link (WhatsApp, tel:, maps) — opens in new tab when `external`
 *  - otherwise renders a <button>
 * Variants: primary (orange) | dark | light | outline | outline-light | ghost
 */
export default function Button({
  to,
  href,
  external = false,
  variant = 'primary',
  size,
  icon,
  iconPosition = 'end',
  className = '',
  children,
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, size && `btn--${size}`, className].filter(Boolean).join(' ')
  const content = (
    <>
      {icon && iconPosition === 'start' && <Icon name={icon} size={18} className="btn__icon" />}
      <span>{children}</span>
      {icon && iconPosition === 'end' && <Icon name={icon} size={18} className="btn__icon" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
