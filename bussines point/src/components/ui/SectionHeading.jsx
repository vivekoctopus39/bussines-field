import Reveal from './Reveal.jsx'

/** Eyebrow + serif title + optional intro text. */
export default function SectionHeading({ id, eyebrow, title, text, align = 'left', tone = 'dark', as: Tag = 'h2', children }) {
  return (
    <Reveal className={`section-heading section-heading--${align} section-heading--${tone}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className="section-heading__title">
        {title}
      </Tag>
      {text && <p className="section-heading__text">{text}</p>}
      {children}
    </Reveal>
  )
}
