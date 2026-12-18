import heroImg from '../assets/images/cat-door.webp'
import usePageMeta from '../hooks/usePageMeta.js'
import PageHero from '../components/sections/PageHero.jsx'
import CTABand from '../components/sections/CTABand.jsx'
import DoorHardwareSection from '../components/door-hardware/DoorHardwareSection.jsx'
import Button from '../components/ui/Button.jsx'

export default function DoorHardware() {
  usePageMeta({
    title: 'Door Hardware & Fittings',
    description:
      'Hinges, tower bolts, aldrops, door stoppers, silencers, door eyes, hydraulic closers, baby latches, door chains and locks at Business Point, Siliguri.',
  })

  return (
    <>
      <PageHero
        eyebrow="Door Hardware"
        title={
          <>
            Door Hardware <em>&amp; Fittings</em>
          </>
        }
        text="Fittings for main doors, room doors and bathroom doors, with the materials, sizes and finishes for each."
        image={heroImg}
        imagePosition="center 45%"
      >
        <Button to="/products#door-hardware" variant="outline-light">
          All Product Categories
        </Button>
      </PageHero>
      <DoorHardwareSection />
      <CTABand
        title="Can’t find what you’re looking for?"
        text="Our range keeps growing. Tell us what you need and we’ll help you find the right product."
      />
    </>
  )
}
