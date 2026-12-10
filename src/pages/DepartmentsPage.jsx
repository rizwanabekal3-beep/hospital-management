import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Users } from 'lucide-react'
import { DEPARTMENTS } from '../data/hospitalData'
import { DepartmentIcon } from '../components/HospitalIcons'

export default function DepartmentsPage() {
  const [searchParams] = useSearchParams()
  const highlighted = searchParams.get('selected')

  return (
    <>
      <section className="mc-page-hero">
        <div className="mc-container">
          <span className="mc-pill-badge">Our Departments</span>
          <h1 className="mc-section-title">Specialized Care Under One Roof</h1>
          <p className="mc-about-copy" style={{ marginBottom: 0 }}>
            Explore MediCare’s specialized medical and surgical centers equipped with advanced diagnostics.
          </p>
        </div>
      </section>

      <section className="mc-page-section">
        <div className="mc-container">
          <div className="mc-cards-grid-3">
            {DEPARTMENTS.map((dept) => {
              const isSelected = highlighted === dept.id
              return (
                <article
                  key={dept.id}
                  className="mc-surface-card"
                  style={{
                    borderColor: isSelected ? '#0e7c78' : undefined,
                    boxShadow: isSelected
                      ? '0 16px 40px rgba(14, 124, 120, 0.16)'
                      : undefined,
                  }}
                >
                  <div
                    className="mc-dept-icon-box"
                    style={{ margin: '0 0 18px' }}
                  >
                    <DepartmentIcon type={dept.icon} />
                  </div>
                  <h2 style={{ margin: '0 0 10px', color: '#0e2439', fontSize: '1.22rem' }}>
                    {dept.name}
                  </h2>
                  <p style={{ margin: '0 0 18px', fontSize: '0.92rem' }}>
                    {dept.summary}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: 14,
                      borderTop: '1px solid #e4eef0',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: '#4c6273',
                      }}
                    >
                      <Users size={15} color="#0e7c78" />
                      {dept.specialists} Specialists
                    </span>
                    <Link
                      to={`/doctors?dept=${encodeURIComponent(dept.name)}`}
                      className="mc-text-link"
                    >
                      <span>View Doctors</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
