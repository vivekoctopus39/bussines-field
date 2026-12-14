import kitchenMain from '../../assets/images/kitchen-main.webp'
import kitchenDetail from '../../assets/images/cat-kitchen.webp'
import { whatsappLink } from '../../data/site.js'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import './KitchenFeature.css'

export const KITCHEN_MESSAGE = 'Hello Business Point, I would like to discuss a modular kitchen project.'

const steps = [
  { icon: 'ruler', label: 'Measurement' },
  { icon: 'layout', label: 'Layout Demo' },
  { icon: 'sparkle', label: 'Final Finishing' },
]

export default function KitchenFeature({ showPageLink = true }) {
  return (
    <section className="section section--green kitchen-feature" aria-labelledby="kitchen-feature-title">
      <div className="kitchen-feature__glow" aria-hidden="true" />
      <div className="container kitchen-feature__grid">
        <Reveal className="kitchen-feature__media">
          <div className="kitchen-feature__frame">
            <img
              src={kitchenMain}
              alt="Premium modular kitchen with dark cabinetry, marble island and warm lighting"
              loading="lazy"
            />
          </div>
          <div className="kitchen-feature__detail">
            <img src={kitchenDetail} alt="Brass tap and cabinet hardware detail" loading="lazy" />
          </div>
          <span className="kitchen-feature__tag">Our Speciality</span>
        </Reveal>

        <div className="kitchen-feature__content">
          <Reveal>
            <p className="eyebrow">Modular Kitchen</p>
            <h2 id="kitchen-feature-title" className="kitchen-feature__title">
              Modular Kitchens, <em>Perfected.</em>
            </h2>
            <p className="kitchen-feature__text">
              From Measurement &amp; Layout Demo to Final Finishing – Within Your Budget.
            </p>
            <p className="kitchen-feature__sub">
              Thoughtfully planned kitchens built with the right boards, finishes, hardware and accessories — guided
              by you at every step.
            </p>
          </Reveal>

          <Reveal as="ol" className="kitchen-feature__steps" delay={120}>
            {steps.map((s, i) => (
              <li key={s.label}>
                <span className="kitchen-feature__step-icon">
                  <Icon name={s.icon} size={22} />
                </span>
                <span className="kitchen-feature__step-num">Step {i + 1}</span>
                <span className="kitchen-feature__step-label">{s.label}</span>
              </li>
            ))}
          </Reveal>

          <Reveal className="kitchen-feature__actions" delay={200}>
            <Button href={whatsappLink(KITCHEN_MESSAGE)} external icon="arrowRight">
              Discuss Your Kitchen Project
            </Button>
            {showPageLink && (
              <Button to="/modular-kitchen" variant="outline-light">
                Explore Modular Kitchens
              </Button>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
