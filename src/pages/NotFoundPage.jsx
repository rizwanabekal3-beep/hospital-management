import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <section className="mc-page-section">
      <div className="mc-container" style={{ textAlign: 'center', maxWidth: 540 }}>
        <span className="mc-pill-badge">404 · Page Not Found</span>
        <h1 className="mc-section-title">We Couldn&apos;t Find That Page</h1>
        <p className="mc-about-copy" style={{ margin: '0 auto 28px' }}>
          The page you are looking for may have moved. Return to the MediCare home page
          or book an appointment directly.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/" className="mc-btn mc-btn--primary">
            <span>Go to Home</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/book-appointment" className="mc-btn mc-btn--ghost">
            Book Appointment
          </Link>
        </div>
      </div>
    </section>
  )
}
