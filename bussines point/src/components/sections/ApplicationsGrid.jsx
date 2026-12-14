import { applications } from '../../data/site.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import './ApplicationsGrid.css'

/**
 * Six application cards. `detailed` adds the typical requirements list
 * (used on the Applications page).
 */
export default function ApplicationsGrid({ detailed = false, showLink = true }) {
  return (
    <section className="section section--paper applications" aria-labelledby="applications-title">
      <div className="container">
        <SectionHeading
          id="applications-title"
          align="center"
          eyebrow="Applications"
          title={
            <>
              Solutions for <em>Every Space</em>
            </>
          }
          text="Whether it’s a family home or a busy institution, we supply the hardware and materials that make interiors work."
        />

        <ul className="applications__grid">
          {applications.map((app, i) => (
            <Reveal
              as="li"
              key={app.id}
              id={detailed ? app.id : undefined}
              delay={(i % 3) * 100}
              className="app-card-wrap"
            >
              <article className="app-card">
                <div className="app-card__media">
                  <div className="app-card__img">
                    <img src={app.image} alt={`${app.name} interior`} loading="lazy" />
                  </div>
                  <span className="app-card__icon">
                    <Icon name={app.icon} size={22} />
                  </span>
                </div>
                <div className="app-card__body">
                  <h3 className="app-card__title">{app.name}</h3>
                  <p className="app-card__text">{app.text}</p>
                  {detailed && (
                    <ul className="app-card__needs" aria-label={`Typical requirements for ${app.name}`}>
                      {app.needs.map((n) => (
                        <li key={n}>
                          <Icon name="check" size={14} strokeWidth={2.2} />
                          {n}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        {showLink && (
          <Reveal className="applications__more">
            <Button to="/applications" variant="outline" icon="arrowRight">
              Explore Applications
            </Button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
