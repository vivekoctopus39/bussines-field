import { RouterProvider } from './router/Router.jsx'
import { useRouter } from './router/router-context.js'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import DoorHardware from './pages/DoorHardware.jsx'
import ModularKitchen from './pages/ModularKitchen.jsx'
import Applications from './pages/Applications.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const routes = {
  '/': Home,
  '/about': About,
  '/products': Products,
  '/products/door-hardware': DoorHardware,
  '/modular-kitchen': ModularKitchen,
  '/applications': Applications,
  '/gallery': GalleryPage,
  '/contact': Contact,
}

function CurrentPage() {
  const { path } = useRouter()
  const Page = routes[path] ?? NotFound
  // key forces a fresh mount (and fresh reveal animations) per page
  return <Page key={path} />
}

export default function App() {
  return (
    <RouterProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <CurrentPage />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </RouterProvider>
  )
}
