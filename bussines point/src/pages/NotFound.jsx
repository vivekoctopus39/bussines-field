import heroImg from '../assets/images/hero.webp'
import usePageMeta from '../hooks/usePageMeta.js'
import PageHero from '../components/sections/PageHero.jsx'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  usePageMeta({ title: 'Page Not Found', description: 'The page you are looking for could not be found.' })

  return (
    <PageHero
      eyebrow="Page not found"
      title={
        <>
          This page has <em>moved or doesn’t exist.</em>
        </>
      }
      text="Let’s get you back on track — head to the homepage or explore our products."
      image={heroImg}
    >
      <Button to="/" icon="arrowRight">
        Back to Home
      </Button>
      <Button to="/products" variant="outline-light">
        Explore Products
      </Button>
    </PageHero>
  )
}
