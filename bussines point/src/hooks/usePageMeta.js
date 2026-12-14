import { useEffect } from 'react'

const SITE = 'Business Point'

const setMeta = (attr, key, content) => {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

/** Sets the document title, description and Open Graph tags for a page. */
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE}, Siliguri` : `${SITE} | Furniture Hardware & Interior Products, Siliguri`
    document.title = fullTitle
    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
    }
    setMeta('property', 'og:title', fullTitle)
  }, [title, description])
}
