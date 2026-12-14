import heroImg from '../assets/images/kitchen-main.webp'
import kitchen2 from '../assets/images/kitchen-2.webp'
import kitchen3 from '../assets/images/kitchen-3.webp'
import kitchenDetail from '../assets/images/cat-kitchen.webp'
import kitchenDark from '../assets/images/cat-furniture.webp'
import kitchenBright from '../assets/images/gallery-11.webp'
import usePageMeta from '../hooks/usePageMeta.js'
import { kitchenLayouts, kitchenProcess, whatsappLink } from '../data/site.js'
import { KITCHEN_MESSAGE } from '../components/sections/KitchenFeature.jsx'
import PageHero from '../components/sections/PageHero.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Icon from '../components/ui/Icon.jsx'
import Button from '../components/ui/Button.jsx'
import Gallery from '../components/gallery/Gallery.jsx'
import './pages.css'

const components = [
  { icon: 'layers', title: 'Plywood & Boards', text: 'MR, BWR and BWP plywood grades, plus HDMR and MDF boards.' },
  { icon: 'sparkle', title: 'Laminates & Inner Mica', text: 'Surface finishes outside and clean inner laminates inside.' },
  { icon: 'wrench', title: 'Kitchen Hardware', text: 'Hardware and fittings for smooth-opening shutters and drawers.' },
  { icon: 'layout', title: 'Kitchen Accessories', text: 'Accessories that keep your kitchen organised and efficient.' },
]

const kitchenImages = [
  { src: heroImg, title: 'Dark Cabinetry & Marble Island', category: 'Kitchen', alt: 'Modular kitchen with dark cabinets and a marble island' },
  { src: kitchen2, title: 'L-Shaped Kitchen', category: 'Kitchen', alt: 'L-shaped kitchen with grey cabinets and open shelving' },
  { src: kitchen3, title: 'Bright White Kitchen', category: 'Kitchen', alt: 'White kitchen with marble island and copper accents' },
  { src: kitchenDetail, title: 'Fittings & Finishes', category: 'Kitchen', alt: 'Kitchen fittings with brass tap and cabinet handles' },
  { src: kitchenBright, title: 'Garden-View Kitchen', category: 'Kitchen', alt: 'Light kitchen with large window and warm wood accents' },
  { src: kitchenDark, title: 'Handle Detail', category: 'Kitchen', alt: 'Black kitchen cabinets with slim handles' },
]

export default function ModularKitchen() {
  usePageMeta({
    title: 'Modular Kitchen',
    description:
      'Modular kitchens in Siliguri by Business Point — from measurement and layout demo to final finishing, within your budget.',
  })

  return (
    <>
      <PageHero
        eyebrow="Modular Kitchen"
        title={
          <>
            Modular Kitchens, <em>Perfected.</em>
          </>
        }
        text="From Measurement & Layout Demo to Final Finishing – Within Your Budget."
        image={heroImg}
      >
        <Button href={whatsappLink(KITCHEN_MESSAGE)} external icon="arrowRight">
          Discuss Your Kitchen Project
        </Button>
        <Button href="#kitchen-process" variant="outline-light">
          How It Works
        </Button>
      </PageHero>

      <section className="section section--paper" aria-labelledby="kitchen-intro-title">
        <div className="container kitchen-intro">
          <Reveal className="kitchen-intro__media">
            <img src={kitchen2} alt="Modern L-shaped modular kitchen" loading="lazy" />
            <div className="kitchen-intro__badge">
              <span className="serif">Within</span>
              <span>Your Budget</span>
            </div>
          </Reveal>
          <Reveal className="kitchen-intro__text" delay={100}>
            <p className="eyebrow">Our Speciality</p>
            <h2 id="kitchen-intro-title" className="section-heading__title">
              A kitchen designed around <em>the way you live</em>
            </h2>
            <p>
              The kitchen is the heart of every home. We plan each modular kitchen around your space, your cooking
              habits and your budget — then bring it to life with the right boards, finishes, hardware and
              accessories.
            </p>
            <p>
              You stay involved from the first measurement to the final finishing, with a layout demo before work
              begins so you know exactly what to expect.
            </p>
            <div className="kitchen-intro__layouts">
              <span className="kitchen-intro__layouts-label">Layouts we work with</span>
              <ul>
                {kitchenLayouts.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="kitchen-process" className="section section--green process" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            id="process-title"
            tone="light"
            align="center"
            eyebrow="How It Works"
            title={
              <>
                From measurement <em>to final finishing</em>
              </>
            }
            text="A clear, step-by-step process — so your kitchen is planned properly and finished beautifully."
          />
          <ol className="process__list">
            {kitchenProcess.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} className="process__step">
                <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--ivory" aria-labelledby="components-title">
        <div className="container">
          <SectionHeading
            id="components-title"
            eyebrow="What Goes Into Your Kitchen"
            title={
              <>
                Quality inside <em>and out</em>
              </>
            }
            text="Every material and fitting for your modular kitchen is available from Business Point — one source, one point of contact."
          />
          <ul className="offer-grid">
            {components.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 90}>
                <div className="offer-card offer-card--static">
                  <span className="offer-card__icon">
                    <Icon name={c.icon} size={26} strokeWidth={1.4} />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="kitchen-gallery-title">
        <div className="container">
          <SectionHeading
            id="kitchen-gallery-title"
            align="center"
            eyebrow="Kitchen Inspiration"
            title={
              <>
                Ideas for <em>your kitchen</em>
              </>
            }
            text="Representative kitchen designs for inspiration. Click any image to view it larger."
          />
          <Gallery items={kitchenImages} />
        </div>
      </section>

      <CTABand
        title="Let’s plan your kitchen"
        text="Share your kitchen size and requirements, and we’ll arrange a measurement and layout demo."
        message={KITCHEN_MESSAGE}
      />
    </>
  )
}
