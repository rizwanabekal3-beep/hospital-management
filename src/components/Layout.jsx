import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }, [pathname])

  return (
    <>
      <a className="mc-skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" style={{ flex: 1 }} tabIndex="-1">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
