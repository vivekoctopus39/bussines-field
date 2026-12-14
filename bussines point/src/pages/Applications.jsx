import heroImg from '../assets/images/app-hotel.webp'
import usePageMeta from '../hooks/usePageMeta.js'
import { applications } from '../data/site.js'
import PageHero from '../components/sections/PageHero.jsx'
import ApplicationsGrid from '../components/sections/ApplicationsGrid.jsx'
import WhyChooseUs from '../components/sections/WhyChooseUs.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import './pages.css'

export default function Applications() {
  usePageMeta({
    title: 'Applications',
    description:
      'Interior hardware and materials for homes, hotels, hospitals, offices, educational institutions and commercial spaces — Business Point, Siliguri.',
  })

  return (
    <>
      <PageHero
        eyebrow="Applications"
        title={
          <>
            Solutions for <em>Every Space</em>
          </>
        }
        text="Complete interior solutions for homes, offices, hotels, hospitals and institutions."
        image={heroImg}
      />

      <nav className="category-nav" aria-label="Application types">
        <div className="container">
          <ul className="category-nav__list">
            {applications.map((a) => (
              <li key={a.id}>
                <a href={`#${a.id}`}>{a.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <ApplicationsGrid detailed showLink={false} />
      <WhyChooseUs />
      <CTABand
        title="Planning a project for your space?"
        text="Tell us about your home, hotel, hospital, office, institution or commercial space — we’ll help with the right products."
        message="Hello Business Point, I would like to discuss interior products for my project."
      />
    </>
  )
}
