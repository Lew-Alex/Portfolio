import { useCallback, useEffect, useState } from 'react'

// The site opens dark for everyone, always.
//
// The operating system's colour preference and any choice stored from an
// earlier visit are deliberately ignored. The toggle flips the theme for as
// long as you are on the page; it does not survive a reload.
//
// index.html sets data-theme="dark" too, so there is no white flash on load.
export default function useTheme() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.dataset.theme = 'dark'
    else delete root.dataset.theme

    // Keep the browser's own chrome (address bar on mobile) in step.
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c0e11' : '#f8f7f4')

    // Clear any choice an earlier build stored, so nothing overrides the default.
    try {
      window.localStorage.removeItem('theme')
    } catch {
      // ignore
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme, themeChoice: theme === 'light' ? null : 'dark' }
}
