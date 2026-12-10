import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  FileHeart,
  FlaskConical,
  Pill,
  Stethoscope,
  Video,
} from 'lucide-react'
import { SERVICES_LIST } from '../data/hospitalData'

const SERVICE_ICONS = {
  'emergency-care': Activity,
  'health-checkups': Stethoscope,
  laboratory: FlaskConical,
  pharmacy: Pill,
  telemedicine: Video,
  'medical-records': FileHeart,
}

export default function ServicesPage() {
  return (
    <>
      <section className="mc-page-hero">
        <div className="mc-container">
          <span className="mc-pill-badge">Hospital Services</span>
          <h1 className="mc-section-title">Comprehensive Clinical &amp; Support Services</h1>
          <p className="mc-about-copy" style={{ marginBottom: 0 }}>
            Seamless diagnostics, 24/7 emergency response, in-house pharmacy, and digital patient access.
          </p>
        </div>
      </section>

      <section className="mc-page-section">
        <div className="mc-container">
          <div className="mc-cards-grid-3">
            {SERVICES_LIST.map((service) => {
              const Icon = SERVICE_ICONS[service.id] || Activity
              return (
                <article key={service.id} className="mc-surface-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 18,
                    }}
                  >
                    <span className="mc-feature-icon">
                      <Icon size={24} color="#0e7c78" />
                    </span>
                    <span className="mc-pill-badge" style={{ marginBottom: 0, fontSize: '0.75rem' }}>
                      {service.tag}
                    </span>
                  </div>
                  <h2 style={{ margin: '0 0 10px', color: '#0e2439', fontSize: '1.18rem' }}>
                    {service.title}
                  </h2>
                  <p style={{ margin: '0 0 18px', fontSize: '0.92rem' }}>
                    {service.description}
                  </p>
                  <Link
                    to={service.id === 'medical-records' ? '/patient-portal' : '/book-appointment'}
                    className="mc-text-link"
                  >
                    <span>
                      {service.id === 'medical-records' ? 'Open Patient Portal' : 'Book This Service'}
                    </span>
                    <ArrowRight size={15} />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
