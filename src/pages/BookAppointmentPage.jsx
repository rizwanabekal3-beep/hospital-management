import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CalendarDays, CheckCircle2 } from 'lucide-react'
import { DEPARTMENTS, DOCTORS } from '../data/hospitalData'

export default function BookAppointmentPage() {
  const [searchParams] = useSearchParams()
  const preselectedDoctorId = searchParams.get('doctor') || ''
  const matchedDoctor = DOCTORS.find((d) => d.id === preselectedDoctorId)

  const [form, setForm] = useState({
    patientName: '',
    phone: '',
    email: '',
    department: matchedDoctor?.department || DEPARTMENTS[0].name,
    doctorId: matchedDoctor?.id || DOCTORS[0].id,
    date: '',
    timeSlot: '10:00 AM',
    notes: '',
  })
  const [confirmed, setConfirmed] = useState(false)

  const handleDepartmentChange = (deptName) => {
    const firstDoctor = DOCTORS.find((d) => d.department === deptName)
    setForm((prev) => ({
      ...prev,
      department: deptName,
      doctorId: firstDoctor ? firstDoctor.id : prev.doctorId,
    }))
  }

  const selectedDoctor = DOCTORS.find((d) => d.id === form.doctorId)

  const handleSubmit = (e) => {
    e.preventDefault()
    setConfirmed(true)
  }

  return (
    <>
      <section className="mc-page-hero">
        <div className="mc-container">
          <span className="mc-pill-badge">Online Booking</span>
          <h1 className="mc-section-title">Book Your Appointment</h1>
          <p className="mc-about-copy" style={{ marginBottom: 0 }}>
            Choose your preferred department, specialist doctor, and consultation slot.
          </p>
        </div>
      </section>

      <section className="mc-page-section">
        <div className="mc-container" style={{ maxWidth: 820 }}>
          <article className="mc-surface-card">
            {confirmed ? (
              <div style={{ textAlign: 'center', padding: '20px 12px' }}>
                <CheckCircle2 size={44} color="#0e7c78" style={{ margin: '0 auto 12px' }} />
                <h2 style={{ margin: '0 0 8px', color: '#0e2439' }}>
                  Appointment Request Confirmed
                </h2>
                <p style={{ margin: '0 0 20px', fontSize: '0.96rem' }}>
                  Thank you, <strong>{form.patientName}</strong>. Your consultation with{' '}
                  <strong>{selectedDoctor?.name || 'our specialist'}</strong> ({form.department}) on{' '}
                  <strong>{form.date || 'your selected date'}</strong> at{' '}
                  <strong>{form.timeSlot}</strong> has been scheduled.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="mc-btn mc-btn--primary"
                    onClick={() => setConfirmed(false)}
                  >
                    Book Another Appointment
                  </button>
                  <Link to="/" className="mc-btn mc-btn--ghost">
                    Back to Home
                  </Link>
                </div>
              </div>
            ) : (
              <form className="mc-form-grid" onSubmit={handleSubmit}>
                <div className="mc-field">
                  <label htmlFor="appt-name">Patient Full Name</label>
                  <input
                    id="appt-name"
                    required
                    value={form.patientName}
                    onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                    placeholder="Enter patient name"
                  />
                </div>
                <div className="mc-field">
                  <label htmlFor="appt-phone">Phone Number</label>
                  <input
                    id="appt-phone"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="mc-field">
                  <label htmlFor="appt-email">Email Address</label>
                  <input
                    id="appt-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="patient@example.com"
                  />
                </div>
                <div className="mc-field">
                  <label htmlFor="appt-dept">Department</label>
                  <select
                    id="appt-dept"
                    value={form.department}
                    onChange={(e) => handleDepartmentChange(e.target.value)}
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mc-field">
                  <label htmlFor="appt-doctor">Specialist Doctor</label>
                  <select
                    id="appt-doctor"
                    value={form.doctorId}
                    onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                  >
                    {DOCTORS.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} ({doc.specialty})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mc-field">
                  <label htmlFor="appt-date">Preferred Date</label>
                  <input
                    id="appt-date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>
                <div className="mc-field mc-field--full">
                  <label htmlFor="appt-slot">Preferred Time Slot</label>
                  <select
                    id="appt-slot"
                    value={form.timeSlot}
                    onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                  >
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                  </select>
                </div>
                <div className="mc-field mc-field--full">
                  <label htmlFor="appt-notes">Reason for Visit (Optional)</label>
                  <textarea
                    id="appt-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Briefly describe symptoms or consultation request..."
                  />
                </div>
                <div className="mc-field mc-field--full">
                  <button type="submit" className="mc-btn mc-btn--primary">
                    <CalendarDays size={17} />
                    <span>Confirm Appointment</span>
                  </button>
                </div>
              </form>
            )}
          </article>
        </div>
      </section>
    </>
  )
}
