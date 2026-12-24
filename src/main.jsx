import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes.jsx'
import './index.css'

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
)

// GitHub Pages also serves about.html at /about.html: show the clean address.
const { pathname, search, hash } = window.location
if (pathname.endsWith('.html')) {
  const clean = pathname.replace(/(index)?\.html$/, '')
  window.history.replaceState(null, '', clean + search + hash)
}

// Built pages arrive with their HTML already in #root (see scripts/prerender.mjs).
// Reuse it only if it was built for this address; otherwise (the dev server, or
// 404.html serving an address like /about/) render from scratch.
const root = document.getElementById('root')
if (root.dataset.path === window.location.pathname) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
