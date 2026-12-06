import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Aurora from './components/Aurora.jsx'

// One title per route, so search results and browser tabs say which page it is.
const TITLES = {
  '/': 'Accuarion — Advancing the world, built right',
  '/about': 'About — Accuarion',
  '/products': 'Products — Accuarion',
  '/products/arcaerp': 'ArcaERP — Accuarion',
  '/products/arcatrust': 'ArcaTrust — Accuarion',
  '/products/arcatax': 'ArcaTax — Accuarion',
  '/products/arcacore': 'ArcaCore — Accuarion',
  '/contact': 'Contact — Accuarion',
  '/privacy': 'Privacy notice — Accuarion',
  '/terms': 'Terms of use — Accuarion',
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const key = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    document.title = TITLES[key] || 'Accuarion'
  }, [pathname])

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Aurora />
      <Nav />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
