import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { CONTACT_INFO } from '../data/hospitalData'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <>
      <section className="mc-page-hero">
        <div className="mc-container">
          <span className="mc-pill-badge">Contact Us</span>
          <h1 className="mc-section-title">We Are Here to Help 24/7</h1>
          <p className="mc-about-copy" style={{ marginBottom: 0 }}>
            Reach out for appointments, emergency assistance, medical records, or general inquiries.
          </p>
        </div>
      </section>

      <section className="mc-page-section">
        <div className="mc-container">
          <div className="mc-cards-grid-2">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <article className="mc-surface-card">
                <h2 style={{ margin: '0 0 18px', color: '#0e2439', fontSize: '1.25rem' }}>
                  Hospital Helpdesk &amp; Location
                </h2>
                <div style={{ display: 'grid', gap: 16 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span className="mc-stat-icon"><Phone size={18} /></span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#0e2439' }}>24/7 Helpline</div>
                      <div>{CONTACT_INFO.phone}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span className="mc-stat-icon"><Mail size={18} /></span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#0e2439' }}>Email Support</div>
                      <div>{CONTACT_INFO.email}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span className="mc-stat-icon"><MapPin size={18} /></span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#0e2439' }}>Hospital Campus</div>
                      <div>{CONTACT_INFO.address}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span className="mc-stat-icon"><Clock size={18} /></span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#0e2439' }}>Visiting Hours</div>
                      <div>OPD: Mon - Sat, 8:00 AM - 7:00 PM · Emergency: 24/7</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <article className="mc-surface-card">
              <h2 style={{ margin: '0 0 18px', color: '#0e2439', fontSize: '1.25rem' }}>
                Send Us a Message
              </h2>

              {submitted ? (
                <div
                  style={{
                    padding: 24,
                    borderRadius: 14,
                    background: '#f2f9f8',
                    border: '1px solid #bde3df',
                    textAlign: 'center',
                  }}
                >
                  <CheckCircle2 size={36} color="#0e7c78" style={{ margin: '0 auto 10px' }} />
                  <h3 style={{ margin: '0 0 6px', color: '#0e2439' }}>Message Received</h3>
                  <p style={{ margin: '0 0 16px', fontSize: '0.92rem' }}>
                    Our patient care coordinator will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    className="mc-btn mc-btn--primary"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form className="mc-form-grid" onSubmit={handleSubmit}>
                  <div className="mc-field">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="mc-field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 00000"
                    />
                  </div>
                  <div className="mc-field mc-field--full">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="mc-field mc-field--full">
                    <label htmlFor="contact-msg">How Can We Help?</label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your question or feedback..."
                    />
                  </div>
                  <div className="mc-field mc-field--full">
                    <button type="submit" className="mc-btn mc-btn--primary">
                      <Send size={16} />
                      <span>Submit Message</span>
                    </button>
                  </div>
                </form>
              )}
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
