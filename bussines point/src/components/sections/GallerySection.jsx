import { galleryItems, GALLERY_IS_PLACEHOLDER } from '../../data/gallery.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Gallery from '../gallery/Gallery.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'

export function PlaceholderNote() {
  if (!GALLERY_IS_PLACEHOLDER) return null
  return (
    <p className="note gallery-note">
      <Icon name="sparkle" size={18} />
      <span>
        Images shown are representative interiors for inspiration. Photographs of Business Point projects will be
        added soon.
      </span>
    </p>
  )
}

/** Homepage gallery preview. */
export default function GallerySection() {
  return (
    <section className="section section--paper" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading
          id="gallery-title"
          align="center"
          eyebrow="Gallery & Projects"
          title={
            <>
              Interiors that <em>inspire</em>
            </>
          }
          text="A glimpse of the finishes, fittings and spaces that our products help bring to life."
        />
        <Gallery items={galleryItems} limit={6} />
        <Reveal className="gallery-section__footer">
          <PlaceholderNote />
          <Button to="/gallery" variant="dark" icon="arrowRight">
            View Full Gallery
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
