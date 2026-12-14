import usePageMeta from '../hooks/usePageMeta.js'
import HomeHero from '../components/sections/HomeHero.jsx'
import AboutIntro from '../components/sections/AboutIntro.jsx'
import CategoryGrid from '../components/sections/CategoryGrid.jsx'
import BaseMaterials from '../components/sections/BaseMaterials.jsx'
import KitchenFeature from '../components/sections/KitchenFeature.jsx'
import ApplicationsGrid from '../components/sections/ApplicationsGrid.jsx'
import WhyChooseUs from '../components/sections/WhyChooseUs.jsx'
import GallerySection from '../components/sections/GallerySection.jsx'
import ContactSection from '../components/contact/ContactSection.jsx'

export default function Home() {
  usePageMeta({
    description:
      'Business Point, Siliguri — your trusted destination for furniture hardware, interior décor, modular kitchen accessories, plywood, laminates and building interior materials.',
  })

  return (
    <>
      <HomeHero />
      <AboutIntro />
      <CategoryGrid />
      <BaseMaterials />
      <KitchenFeature />
      <ApplicationsGrid />
      <WhyChooseUs />
      <GallerySection />
      <ContactSection />
    </>
  )
}
