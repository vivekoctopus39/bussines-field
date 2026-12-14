import heroImg from '../assets/images/app-commercial.webp'
import usePageMeta from '../hooks/usePageMeta.js'
import { business, whatsappLink } from '../data/site.js'
import PageHero from '../components/sections/PageHero.jsx'
import ContactSection from '../components/contact/ContactSection.jsx'
import Button from '../components/ui/Button.jsx'

export default function Contact() {
  usePageMeta({
    title: 'Contact Us',
    description: `Contact Business Point, ${business.address.short}. WhatsApp ${business.whatsapp.display}, call ${business.phones
      .map((p) => p.display)
      .join(' / ')}.`,
  })

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Visit, call <em>or message us</em>
          </>
        }
        text={`${business.address.short}. We’re happy to help with your interior requirements.`}
        image={heroImg}
      >
        <Button href={whatsappLink()} external variant="whatsapp" icon="whatsapp" iconPosition="start">
          WhatsApp {business.whatsapp.display}
        </Button>
        <Button href={`tel:${business.phones[0].tel}`} variant="outline-light" icon="phone" iconPosition="start">
          Call {business.phones[0].display}
        </Button>
      </PageHero>

      <ContactSection />
    </>
  )
}
