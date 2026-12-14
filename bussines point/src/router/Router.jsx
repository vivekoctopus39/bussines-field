import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { RouterContext, normalizePath, useRouter } from './router-context.js'

const readLocation = () => ({
  path: normalizePath(window.location.pathname),
  hash: window.location.hash.slice(1),
})

const scrollToHash = (hash, behavior = 'smooth') => {
  if (!hash) return false
  const el = document.getElementById(decodeURIComponent(hash))
  if (!el) return false
  el.scrollIntoView({ behavior, block: 'start' })
  return true
}

/**
 * Minimal History-API router: clean URLs, anchor (#hash) support and
 * scroll-to-top on page change. No external dependency required.
 */
export function RouterProvider({ children }) {
  const [location, setLocation] = useState(readLocation)

  useEffect(() => {
    const onPop = () => setLocation(readLocation())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin)
    const next = { path: normalizePath(url.pathname), hash: url.hash.slice(1) }
    const current = readLocation()

    if (next.path === current.path && next.hash === current.hash) {
      // Same location: just scroll (to anchor or to top)
      if (!scrollToHash(next.hash)) window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.history.pushState({}, '', url.pathname + url.hash)
    if (next.path === current.path) {
      setLocation(next)
      scrollToHash(next.hash)
      return
    }
    setLocation(next)
  }, [])

  // After a page change: jump to the anchor if there is one, otherwise to the top.
  useLayoutEffect(() => {
    if (location.hash) {
      // Wait a frame so the new page has rendered its sections.
      const id = requestAnimationFrame(() => {
        if (!scrollToHash(location.hash, 'auto')) window.scrollTo(0, 0)
      })
      return () => cancelAnimationFrame(id)
    }
    window.scrollTo(0, 0)
    return undefined
    // Only react to page changes; in-page hash changes scroll smoothly in navigate().
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.path])

  const value = useMemo(() => ({ ...location, navigate }), [location, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

/** Internal link: intercepts plain left-clicks and routes client-side. */
export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter()

  const handleClick = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}

/** Like Link, but adds `aria-current="page"` and an active class when the route matches. */
export function NavLink({ to, className = '', activeClassName = 'is-active', ...rest }) {
  const { path } = useRouter()
  const target = normalizePath(to.split('#')[0])
  const isActive = target === path
  return (
    <Link
      to={to}
      className={`${className} ${isActive ? activeClassName : ''}`.trim()}
      aria-current={isActive ? 'page' : undefined}
      {...rest}
    />
  )
}
