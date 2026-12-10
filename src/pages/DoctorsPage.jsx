import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, CalendarDays, Clock } from 'lucide-react'
import { DEPARTMENTS, DOCTORS } from '../data/hospitalData'
import { DOCTOR_IMAGES } from '../assets/images'

export default function DoctorsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialDept = searchParams.get('dept') || 'All'
  const [selectedDept, setSelectedDept] = useState(initialDept)

  const departmentFilters = ['All', ...DEPARTMENTS.map((d) => d.name)]

  const filteredDoctors = useMemo(() => {
    if (selectedDept === 'All') return DOCTORS
    return DOCTORS.filter((doc) => doc.department === selectedDept)
  }, [selectedDept])

  const handleFilterChange = (dept) => {
    setSelectedDept(dept)
    if (dept === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ dept })
    }
  }

  return (
    <>
      <section className="mc-page-hero">
        <div className="mc-container">
          <span className="mc-pill-badge">Our Expert Team</span>
          <h1 className="mc-section-title">Meet Our Specialist Doctors</h1>
          <p className="mc-about-copy" style={{ marginBottom: 0 }}>
            Browse board-certified physicians and surgeons across our clinical departments.
          </p>
        </div>
      </section>

      <section className="mc-page-section">
        <div className="mc-container">
          <div className="mc-filter-pills" role="tablist" aria-label="Filter doctors by department">
            {departmentFilters.map((dept) => (
              <button
                key={dept}
                type="button"
                className={`mc-filter-pill ${selectedDept === dept ? 'active' : ''}`}
                onClick={() => handleFilterChange(dept)}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="mc-cards-grid-3">
            {filteredDoctors.map((doc) => (
              <article key={doc.id} className="mc-doctor-card" style={{ padding: 18 }}>
                <div className="mc-doctor-photo-wrap" style={{ marginBottom: 16 }}>
                  <img
                    src={DOCTOR_IMAGES[doc.imageKey]}
                    alt={`${doc.name} — ${doc.specialty}`}
                  />
                </div>
                <span className="mc-pill-badge" style={{ marginBottom: 10, fontSize: '0.75rem' }}>
                  {doc.department}
                </span>
                <h2 className="mc-doctor-name" style={{ fontSize: '1.12rem', marginBottom: 4 }}>
                  {doc.name}
                </h2>
                <p className="mc-doctor-specialty" style={{ marginBottom: 8, fontSize: '0.88rem' }}>
                  {doc.specialty} · {doc.qualification}
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.82rem',
                    color: '#4c6273',
                    marginBottom: 16,
                  }}
                >
                  <Clock size={15} color="#0e7c78" />
                  <span>{doc.availability}</span>
                </div>
                <Link
                  to={`/book-appointment?doctor=${encodeURIComponent(doc.id)}`}
                  className="mc-btn mc-btn--primary"
                  style={{ width: '100%' }}
                >
                  <CalendarDays size={16} />
                  <span>Book Consultation</span>
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
