import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Aurora from './components/Aurora.jsx'
import { PAGES, NOT_FOUND, SITE_URL } from './seo.js'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const key = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    const page = PAGES[key] || NOT_FOUND
    document.title = page.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + key)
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
