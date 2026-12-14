import { createContext, useContext } from 'react'

export const RouterContext = createContext({ path: '/', hash: '', navigate: () => {} })

export const useRouter = () => useContext(RouterContext)

/** Normalise a pathname: strip trailing slashes (except root). */
export const normalizePath = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/'
