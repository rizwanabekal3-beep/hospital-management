import { Link } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, HeartHandshake, ShieldCheck, Users } from 'lucide-react'
import { ABOUT_STATS } from '../data/hospitalData'
import { HOSPITAL_IMAGES } from '../assets/images'

const PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Patient-Centered Philosophy',
    copy: 'Every treatment plan is personalized around patient comfort, transparency, and long-term recovery.',
  },
  {
    icon: ShieldCheck,
    title: 'Accredited Clinical Safety',
    copy: 'Strict infection-control protocols, digital medication verification, and evidence-based care pathways.',
  },
  {
    icon: Users,
    title: 'Multi-Specialty Collaboration',
    copy: 'Cardiologists, neurologists, surgeons, and rehabilitation teams collaborate seamlessly under one roof.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="mc-page-hero">
        <div className="mc-container">
          <span className="mc-pill-badge">About MediCare</span>
          <h1 className="mc-section-title" style={{ maxWidth: 640 }}>
            Compassionate Care for a Healthier You
          </h1>
          <p className="mc-about-copy" style={{ marginBottom: 0 }}>
            For over 15 years, MediCare Hospital has combined medical excellence,
            modern diagnostic technology, and deeply empathetic care for families across Kerala.
          </p>
        </div>
      </section>

      <section className="mc-page-section">
        <div className="mc-container">
          <div className="mc-about-grid" style={{ marginBottom: 64 }}>
            <div className="mc-about-photo">
              <img
                src={HOSPITAL_IMAGES.building}
                alt="MediCare Hospital campus"
              />
            </div>
            <div>
              <span className="mc-eyebrow-line">Our Mission</span>
              <h2 className="mc-section-title">Better Care. Healthier Tomorrow.</h2>
              <p className="mc-about-copy">
                MediCare is a modern multi-specialty hospital dedicated to providing
                accessible, ethical, and world-class healthcare. From 24/7 trauma care
                to preventive health checkups, our campus is built for rapid diagnosis and healing.
              </p>
              <div style={{ display: 'grid', gap: 10, marginBottom: 26 }}>
                {[
                  '24/7 Emergency & Intensive Care Units',
                  '55+ Full-Time Senior Specialists & Surgeons',
                  'Integrated Digital Patient Portal & Electronic Health Records',
                ].map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={18} color="#0e7c78" />
                    <span style={{ fontWeight: 500, color: '#0e2439' }}>{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/doctors" className="mc-btn mc-btn--primary">
                <span>Meet Our Specialists</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mc-cards-grid-3" style={{ marginBottom: 48 }}>
            {ABOUT_STATS.map((stat) => (
              <div key={stat.id} className="mc-surface-card" style={{ textAlign: 'center' }}>
                <div className="mc-stat-icon" style={{ margin: '0 auto 12px', width: 46, height: 46 }}>
                  <Award size={22} />
                </div>
                <div className="mc-stat-value" style={{ fontSize: '2rem', marginBottom: 4 }}>
                  {stat.value}
                </div>
                <div className="mc-stat-label" style={{ fontSize: '0.9rem' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mc-cards-grid-3">
            {PILLARS.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="mc-surface-card">
                <div className="mc-feature-icon" style={{ marginBottom: 16 }}>
                  <Icon size={24} color="#0e7c78" />
                </div>
                <h3 style={{ margin: '0 0 8px', color: '#0e2439', fontSize: '1.1rem' }}>
                  {title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.92rem' }}>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
