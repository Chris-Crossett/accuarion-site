import { useEffect, useState } from 'react'

// Theme: follows the visitor's device setting until they choose, then their
// choice is remembered. index.html applies the class before first paint
// (same key, same rule) so the page never flashes the wrong theme.
const KEY = 'accuarion-theme'
const DARK_BG = '#0A0A0F'
const LIGHT_BG = '#F7F6F2'

function apply(theme) {
  const light = theme === 'light'
  document.documentElement.classList.toggle('light', light)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', light ? LIGHT_BG : DARK_BG)
}

export default function ThemeToggle({ className = '' }) {
  // The built HTML can't know the visitor's theme, so read it after loading.
  const [theme, setTheme] = useState('dark')
  useEffect(() => {
    setTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark')
  }, [])

  // Until the visitor picks, keep following the device if it changes.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = (e) => {
      let saved = null
      try { saved = localStorage.getItem(KEY) } catch { /* storage blocked */ }
      if (saved) return
      const next = e.matches ? 'light' : 'dark'
      apply(next)
      setTheme(next)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    apply(next)
    setTheme(next)
    try { localStorage.setItem(KEY, next) } catch { /* storage blocked: still switches */ }
  }

  const label = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/10 text-ink-secondary hover:text-ink-primary hover:border-white/30 transition ${className}`}
    >
      {theme === 'light' ? (
        // Moon: offers dark
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        // Sun: offers light
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
        </svg>
      )}
    </button>
  )
}
