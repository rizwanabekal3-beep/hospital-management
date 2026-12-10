import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Star,
  Users,
  X,
} from 'lucide-react'
import {
  ABOUT_STATS,
  CTA_SLIDES,
  DEPARTMENTS,
  DOCTORS,
  HERO_FEATURES,
} from '../data/hospitalData'
import { DOCTOR_IMAGES, HOSPITAL_IMAGES } from '../assets/images'
import {
  DepartmentIcon,
  FeatureIcon,
  HeartbeatLine,
} from '../components/HospitalIcons'

const TRUSTED_AVATARS = [
  DOCTOR_IMAGES.ayesha,
  DOCTOR_IMAGES.sameer,
  DOCTOR_IMAGES.fathima,
  DOCTOR_IMAGES.robert,
]

function StatIcon({ type }) {
  if (type === 'users') return <Users size={18} />
  if (type === 'star') return <Star size={18} fill="#0e7c78" />
  return <Award size={18} />
}

export default function HomePage() {
  const [doctorOffset, setDoctorOffset] = useState(0)
  const [activeCtaIndex, setActiveCtaIndex] = useState(0)
  const [videoOpen, setVideoOpen] = useState(false)

  const visibleCount = 4
  const maxOffset = Math.max(0, DOCTORS.length - visibleCount)
  const visibleDoctors = DOCTORS.slice(doctorOffset, doctorOffset + visibleCount)
  const currentCta = CTA_SLIDES[activeCtaIndex]

  return (
    <>
      {/* 1. Hero Section */}
      <section className="mc-hero">
        <div className="mc-hero-blob" aria-hidden="true" />
        <HeartbeatLine className="mc-hero-ecg" stroke="#0d7a78" opacity={0.14} />

        <div className="mc-container">
          <div className="mc-hero-grid">
            <div>
              <span className="mc-pill-badge">Welcome to MediCare Hospital</span>
              <h1 className="mc-hero-title">
                Your Health
                <span className="mc-hero-title-accent">Our Priority</span>
              </h1>
              <p className="mc-hero-subtitle">
                Advanced care. Expert doctors. A healthier tomorrow.
              </p>

            
       

              <div className="mc-trusted-row">
                <div className="mc-avatar-stack">
                  {TRUSTED_AVATARS.map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt="MediCare patient and specialist community"
                    />
                  ))}
                </div>
                <span className="mc-trusted-text">Trusted by 50,000+ Patients</span>
              </div>
            </div>

            <div className="mc-hero-visual">
              <div className="mc-hero-photo-frame">
                <img
                  src={HOSPITAL_IMAGES.building}
                  alt="MediCare Hospital modern building exterior"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Feature Cards */}
      <section className="mc-features-wrap" aria-label="Hospital highlights">
        <div className="mc-container">
          <div className="mc-features-grid">
            {HERO_FEATURES.map((feature) => (
              <Link
                key={feature.id}
                to={feature.to}
                className="mc-feature-card"
              >
                <span className="mc-feature-icon">
                  <FeatureIcon type={feature.icon} />
                </span>
                <span className="mc-feature-title">{feature.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About MediCare Section */}
      <section className="mc-about-section">
        <div className="mc-container">
          <div className="mc-about-grid">
            <div>
              <span className="mc-eyebrow-line">About MediCare</span>
              <h2 className="mc-section-title">
                Compassionate Care for a Healthier You
              </h2>
              <p className="mc-about-copy">
                MediCare is a modern multi-specialty hospital dedicated to providing
                the highest quality healthcare with compassion, innovation and care.
              </p>
              <Link to="/about" className="mc-btn mc-btn--primary">
                <span>Learn More</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mc-about-media">
              <div className="mc-about-blob" aria-hidden="true" />
              <div className="mc-about-blob-right" aria-hidden="true" />
              <div className="mc-about-photo">
                <img
                  src={HOSPITAL_IMAGES.lobby}
                  alt="MediCare Hospital modern reception and lobby"
                />
              </div>

              <div className="mc-stats-card">
                {ABOUT_STATS.map((stat) => (
                  <div key={stat.id} className="mc-stat-item">
                    <span className="mc-stat-icon">
                      <StatIcon type={stat.icon} />
                    </span>
                    <div>
                      <div className="mc-stat-value">{stat.value}</div>
                      <div className="mc-stat-label">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Departments Section */}
      <section className="mc-departments-section">
        <div className="mc-container">
          <div className="mc-section-header-row">
            <div>
              <span className="mc-eyebrow-line">Our Departments</span>
              <h2 className="mc-section-title" style={{ marginBottom: 0 }}>
                Specialized Care Under One Roof
              </h2>
            </div>
            <Link to="/departments" className="mc-text-link">
              <span>Explore All Departments</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mc-departments-grid">
            {DEPARTMENTS.map((dept) => (
              <Link
                key={dept.id}
                to={`/departments?selected=${encodeURIComponent(dept.id)}`}
                className="mc-dept-card"
              >
                <div className="mc-dept-icon-box">
                  <DepartmentIcon type={dept.icon} />
                </div>
                <div className="mc-dept-footer">
                  <span className="mc-dept-name">{dept.name}</span>
                  <span className="mc-circle-arrow" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Meet Our Specialist Doctors Section */}
      <section className="mc-doctors-section">
        <div className="mc-container">
          <div className="mc-doctors-layout">
            <div>
              <span className="mc-pill-badge">Our Expert Team</span>
              <h2 className="mc-section-title">Meet Our Specialist Doctors</h2>
              <p className="mc-doctors-intro-copy">
                Experienced professionals committed to your well-being.
              </p>
              <Link to="/doctors" className="mc-btn mc-btn--primary">
                <span>View All Doctors</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mc-carousel-shell">
              <button
                type="button"
                className="mc-carousel-arrow"
                aria-label="Previous doctors"
                disabled={doctorOffset === 0}
                onClick={() => setDoctorOffset((prev) => Math.max(0, prev - 1))}
              >
                <ChevronLeft size={18} />
              </button>

              <div className="mc-doctors-grid">
                {visibleDoctors.map((doc) => (
                  <Link
                    key={doc.id}
                    to={`/book-appointment?doctor=${encodeURIComponent(doc.id)}`}
                    className="mc-doctor-card"
                  >
                    <div className="mc-doctor-photo-wrap">
                      <img
                        src={DOCTOR_IMAGES[doc.imageKey]}
                        alt={`${doc.name} — ${doc.specialty}`}
                      />
                    </div>
                    <div className="mc-doctor-meta">
                      <div>
                        <h3 className="mc-doctor-name">{doc.name}</h3>
                        <p className="mc-doctor-specialty">{doc.specialty}</p>
                      </div>
                      <span className="mc-circle-arrow" aria-hidden="true">
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              <button
                type="button"
                className="mc-carousel-arrow"
                aria-label="Next doctors"
                disabled={doctorOffset >= maxOffset}
                onClick={() =>
                  setDoctorOffset((prev) => Math.min(maxOffset, prev + 1))
                }
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Appointment CTA Banner */}
      <section className="mc-cta-section">
        <div className="mc-container">
          <div className="mc-cta-banner">
            <HeartbeatLine
              className="mc-cta-pattern-ecg"
              stroke="#79d6cf"
              opacity={0.35}
            />
            <div className="mc-cta-stethoscope-glow" aria-hidden="true" />

            <div className="mc-cta-inner">
              <div>
                <h2 className="mc-cta-title">{currentCta.title}</h2>
                <p className="mc-cta-desc">{currentCta.description}</p>
              </div>
              <Link to={currentCta.ctaTo} className="mc-btn mc-btn--white">
                <span>{currentCta.ctaLabel}</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mc-cta-dots" role="tablist" aria-label="CTA slides">
              {CTA_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeCtaIndex}
                  aria-label={slide.title}
                  className={`mc-cta-dot ${idx === activeCtaIndex ? 'active' : ''}`}
                  onClick={() => setActiveCtaIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Watch Video Modal */}
      {videoOpen && (
        <div
          className="mc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="MediCare Hospital Tour"
          onClick={() => setVideoOpen(false)}
        >
          <div className="mc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mc-modal-header">
              <h2 className="mc-modal-title">Inside MediCare Hospital</h2>
              <button
                type="button"
                className="mc-modal-close"
                aria-label="Close modal"
                onClick={() => setVideoOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div
              style={{
                borderRadius: 14,
                overflow: 'hidden',
                marginBottom: 16,
                border: '1px solid #e4eef0',
              }}
            >
              <img
                src={HOSPITAL_IMAGES.lobby}
                alt="MediCare Hospital virtual walkthrough preview"
                style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }}
              />
            </div>
            <p style={{ margin: '0 0 18px', fontSize: '0.94rem' }}>
              Take a quick look at our 24/7 emergency wing, modular surgical
              suites, automated diagnostics lab, and patient-first healing spaces.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
              <button
                type="button"
                className="mc-btn mc-btn--ghost"
                onClick={() => setVideoOpen(false)}
              >
                Close
              </button>
              <Link
                to="/book-appointment"
                className="mc-btn mc-btn--primary"
                onClick={() => setVideoOpen(false)}
              >
                <span>Schedule a Visit</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


