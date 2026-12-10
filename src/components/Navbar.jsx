import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ArrowRight, Menu, Search, UserRound, X } from 'lucide-react'
import { DEPARTMENTS, DOCTORS, NAV_LINKS, SERVICES_LIST } from '../data/hospitalData'
import { MediCareLogoMark } from './HospitalIcons'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [fontScale, setFontScale] = useState(1)
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.style.setProperty('--mc-font-scale', fontScale)
  }, [fontScale])

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return [
        ...DOCTORS.slice(0, 2).map((d) => ({
          id: `doc-${d.id}`,
          title: d.name,
          subtitle: `${d.specialty} · Doctor`,
          to: `/doctors?dept=${encodeURIComponent(d.department)}`,
        })),
        ...DEPARTMENTS.slice(0, 2).map((dep) => ({
          id: `dep-${dep.id}`,
          title: dep.name,
          subtitle: 'Department',
          to: `/departments?selected=${encodeURIComponent(dep.id)}`,
        })),
      ]
    }

    const docMatches = DOCTORS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.department.toLowerCase().includes(q)
    ).map((d) => ({
      id: `doc-${d.id}`,
      title: d.name,
      subtitle: `${d.specialty} · Doctor`,
      to: `/doctors?dept=${encodeURIComponent(d.department)}`,
    }))

    const deptMatches = DEPARTMENTS.filter(
      (dep) =>
        dep.name.toLowerCase().includes(q) ||
        dep.summary.toLowerCase().includes(q)
    ).map((dep) => ({
      id: `dep-${dep.id}`,
      title: dep.name,
      subtitle: 'Department',
      to: `/departments?selected=${encodeURIComponent(dep.id)}`,
    }))

    const serviceMatches = SERVICES_LIST.filter(
      (srv) =>
        srv.title.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q)
    ).map((srv) => ({
      id: `srv-${srv.id}`,
      title: srv.title,
      subtitle: 'Service',
      to: '/services',
    }))

    return [...docMatches, ...deptMatches, ...serviceMatches].slice(0, 8)
  }, [query])

  const handleSelectResult = (to) => {
    setSearchOpen(false)
    setQuery('')
    navigate(to)
  }

  return (
    <>
      <header className="mc-header">
        <div className="mc-container">
          <nav className="mc-navbar" aria-label="Primary navigation">
            <Link to="/" className="mc-brand" onClick={() => setMobileOpen(false)}>
              <MediCareLogoMark size={34} />
              <span className="mc-brand-text">
                <span className="mc-brand-name">MediCare</span>
                <span className="mc-brand-tagline">Better Care. Healthier Tomorrow.</span>
              </span>
            </Link>

            <ul className="mc-nav-links">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `mc-nav-link ${isActive ? 'active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mc-nav-actions">
              <div className="mc-text-size-controls" aria-label="Text size controls">
                <button
                  type="button"
                  aria-label="Decrease text size"
                  disabled={fontScale <= 0.9}
                  onClick={() => setFontScale((size) => Math.max(0.9, Math.round((size - 0.1) * 10) / 10))}
                >
                  A−
                </button>
                <button
                  type="button"
                  aria-label="Increase text size"
                  disabled={fontScale >= 1.2}
                  onClick={() => setFontScale((size) => Math.min(1.2, Math.round((size + 0.1) * 10) / 10))}
                >
                  A+
                </button>
              </div>
              <button
                type="button"
                className="mc-search-btn"
                aria-label="Search doctors, departments, or services"
                onClick={() => setSearchOpen(true)}
              >
                <Search size={18} />
              </button>
              <span className="mc-nav-divider" aria-hidden="true" />
              <Link to="/patient-portal" className="mc-btn mc-btn--ghost mc-nav-portal-link">
                <UserRound size={16} />
                <span>Patient Portal</span>
              </Link>
              <Link to="/book-appointment" className="mc-btn mc-btn--primary">
                <span>Book Appointment</span>
                <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                className="mc-mobile-toggle"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>
        </div>

        <div className={`mc-mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          <div className="mc-mobile-links">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `mc-mobile-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <Link
            to="/patient-portal"
            className="mc-btn mc-btn--ghost"
            style={{ width: '100%', marginBottom: 10 }}
            onClick={() => setMobileOpen(false)}
          >
            <UserRound size={17} />
            <span>Patient Portal</span>
          </Link>
          <Link
            to="/book-appointment"
            className="mc-btn mc-btn--primary"
            style={{ width: '100%' }}
            onClick={() => setMobileOpen(false)}
          >
            <span>Book Appointment</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      {searchOpen && (
        <div
          className="mc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search MediCare"
          onClick={() => setSearchOpen(false)}
        >
          <div className="mc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mc-modal-header">
              <h2 className="mc-modal-title">Search MediCare Hospital</h2>
              <button
                type="button"
                className="mc-modal-close"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="mc-search-input-wrap">
              <Search size={18} color="#0e7c78" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctors, specialties, departments, or services..."
              />
            </div>
            <div className="mc-search-results">
              {searchResults.length > 0 ? (
                searchResults.map((result) => (
                  <button
                    key={result.id}
                    type="button"
                    className="mc-search-result-item"
                    onClick={() => handleSelectResult(result.to)}
                  >
                    <div>
                      <div style={{ fontWeight: 600, color: '#0e2439', fontSize: '0.94rem' }}>
                        {result.title}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#6c8091' }}>
                        {result.subtitle}
                      </div>
                    </div>
                    <ArrowRight size={16} color="#0e7c78" />
                  </button>
                ))
              ) : (
                <p style={{ textAlign: 'center', padding: '20px 0', color: '#6c8091' }}>
                  No matching doctors, departments, or services found.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
