import heroImg from '../assets/images/gallery-01.webp'
import usePageMeta from '../hooks/usePageMeta.js'
import { galleryItems } from '../data/gallery.js'
import PageHero from '../components/sections/PageHero.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import Gallery from '../components/gallery/Gallery.jsx'
import { PlaceholderNote } from '../components/sections/GallerySection.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import './pages.css'

export default function GalleryPage() {
  usePageMeta({
    title: 'Gallery & Projects',
    description: 'Interior inspiration and project gallery from Business Point, Siliguri.',
  })

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Gallery &amp; <em>Projects</em>
          </>
        }
        text="Explore interiors, finishes and spaces for inspiration on your next project."
        image={heroImg}
      />

      <section className="section section--paper" aria-label="Gallery">
        <div className="container">
          <Reveal className="gallery-page__note">
            <PlaceholderNote />
          </Reveal>
          <Gallery items={galleryItems} showFilters />
        </div>
      </section>

      <CTABand
        title="Inspired by what you see?"
        text="Share a reference image with us on WhatsApp and we’ll help you find the products to create the look."
        message="Hello Business Point, I saw your gallery and would like help creating a similar look."
      />
    </>
  )
}
