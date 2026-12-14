import { useId, useState } from 'react'
import { categories, whatsappLink } from '../../data/site.js'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'

const initial = { name: '', phone: '', email: '', interest: '', message: '' }

const validate = (v) => {
  const errors = {}
  if (!v.name.trim()) errors.name = 'Please enter your name.'
  const digits = v.phone.replace(/\D/g, '')
  if (!digits) errors.phone = 'Please enter your phone number.'
  else if (digits.length < 10 || digits.length > 12) errors.phone = 'Please enter a valid 10-digit phone number.'
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!v.message.trim()) errors.message = 'Please tell us a little about your requirement.'
  return errors
}

const buildMessage = (v) =>
  [
    'Hello Business Point, I have an enquiry from your website.',
    '',
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    ...(v.email.trim() ? [`Email: ${v.email.trim()}`] : []),
    ...(v.interest ? [`Interested in: ${v.interest}`] : []),
    '',
    `Message: ${v.message.trim()}`,
  ].join('\n')

/**
 * Enquiry form. There is no backend, so submitting composes the enquiry and
 * opens it in WhatsApp, ready to send to Business Point.
 */
export default function ContactForm() {
  const uid = useId()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sentLink, setSentLink] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstError = Object.keys(found)[0]
    if (firstError) {
      document.getElementById(`${uid}-${firstError}`)?.focus()
      return
    }
    const link = whatsappLink(buildMessage(values))
    window.open(link, '_blank', 'noopener,noreferrer')
    setSentLink(link)
  }

  const reset = () => {
    setValues(initial)
    setSentLink(null)
  }

  if (sentLink) {
    return (
      <div className="contact-form contact-form--done" role="status">
        <span className="contact-form__done-icon">
          <Icon name="check" size={30} strokeWidth={2} />
        </span>
        <h3>Your enquiry is ready in WhatsApp</h3>
        <p>
          We’ve opened WhatsApp with your details filled in — just press <strong>send</strong> to reach our team. If
          WhatsApp didn’t open, use the button below.
        </p>
        <div className="contact-form__done-actions">
          <Button href={sentLink} external variant="whatsapp" icon="whatsapp" iconPosition="start">
            Open WhatsApp
          </Button>
          <Button variant="outline" onClick={reset}>
            New enquiry
          </Button>
        </div>
      </div>
    )
  }

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${uid}-${name}-error` : undefined,
  })

  const errorText = (name) =>
    errors[name] && (
      <span className="contact-form__error" id={`${uid}-${name}-error`}>
        {errors[name]}
      </span>
    )

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate aria-label="Enquiry form">
      <div className="contact-form__row">
        <div className="field">
          <label htmlFor={`${uid}-name`}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input type="text" autoComplete="name" placeholder="Your full name" required {...field('name')} />
          {errorText('name')}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-phone`}>
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" required {...field('phone')} />
          {errorText('phone')}
        </div>
      </div>

      <div className="contact-form__row">
        <div className="field">
          <label htmlFor={`${uid}-email`}>
            Email <span className="field__optional">(optional)</span>
          </label>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...field('email')} />
          {errorText('email')}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-interest`}>
            Interested In <span className="field__optional">(optional)</span>
          </label>
          <div className="field__select">
            <select {...field('interest')}>
              <option value="">Select a category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
              <option value="Plywood & Base Materials">Plywood &amp; Base Materials</option>
              <option value="Modular Kitchen">Modular Kitchen</option>
              <option value="Complete Interior Project">Complete Interior Project</option>
            </select>
            <Icon name="chevronRight" size={16} className="field__select-icon" />
          </div>
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${uid}-message`}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea rows={5} placeholder="Tell us about your space and what you’re looking for…" required {...field('message')} />
        {errorText('message')}
      </div>

      <div className="contact-form__submit">
        <Button type="submit" variant="primary" icon="whatsapp" iconPosition="start">
          Send Enquiry via WhatsApp
        </Button>
        <p className="contact-form__hint">
          Submitting opens WhatsApp with your enquiry pre-filled, so you can send it to us directly.
        </p>
      </div>
    </form>
  )
}
