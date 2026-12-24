import { Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import ArcaERP from './pages/ArcaERP.jsx'
import ArcaTrust from './pages/ArcaTrust.jsx'
import ArcaTax from './pages/ArcaTax.jsx'
import ArcaCore from './pages/ArcaCore.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import { Privacy, Terms } from './pages/Legal.jsx'

// A new page needs a route here and an entry in seo.js.
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/arcaerp" element={<ArcaERP />} />
        <Route path="products/arcatrust" element={<ArcaTrust />} />
        <Route path="products/arcatax" element={<ArcaTax />} />
        <Route path="products/arcacore" element={<ArcaCore />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
