import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT_INFO } from '../data/hospitalData'
import { MediCareLogoMark } from './HospitalIcons'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Departments', to: '/departments' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

const FOOTER_SERVICES = [
  { label: 'Emergency Care', to: '/services' },
  { label: 'Health Checkups', to: '/services' },
  { label: 'Laboratory', to: '/services' },
  { label: 'Pharmacy', to: '/services' },
  { label: 'Telemedicine', to: '/services' },
  { label: 'Medical Records', to: '/patient-portal' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="mc-footer">
      <div className="mc-container">
        <div className="mc-footer-grid">
          <div>
            <Link to="/" className="mc-brand">
              <MediCareLogoMark light size={36} />
              <span className="mc-brand-text">
                <span className="mc-brand-name mc-brand-name--light">MediCare</span>
                <span className="mc-brand-tagline mc-brand-tagline--light">
                  Better Care. Healthier Tomorrow.
                </span>
              </span>
            </Link>

            <div className="mc-social-row" aria-label="Social media">
              <a
                href="#facebook"
                className="mc-social-btn"
                aria-label="MediCare on Facebook"
                onClick={(e) => e.preventDefault()}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              <a
                href="#instagram"
                className="mc-social-btn"
                aria-label="MediCare on Instagram"
                onClick={(e) => e.preventDefault()}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#youtube"
                className="mc-social-btn"
                aria-label="MediCare on YouTube"
                onClick={(e) => e.preventDefault()}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z" />
                </svg>
              </a>
              <a
                href="#linkedin"
                className="mc-social-btn"
                aria-label="MediCare on LinkedIn"
                onClick={(e) => e.preventDefault()}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM20.44 13.02c0-3.13-1.67-4.59-3.9-4.59-1.8 0-2.61.99-3.06 1.69V8.5H10.1c.04.95 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47V19.5h3.38l-.24-6.48Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mc-footer-heading">Quick Links</h3>
            <ul className="mc-footer-list">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mc-footer-heading">Our Services</h3>
            <ul className="mc-footer-list">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mc-footer-heading">Contact Us</h3>
            <div className="mc-footer-contact-item">
              <Phone size={16} />
              <span>{CONTACT_INFO.phone}</span>
            </div>
            <div className="mc-footer-contact-item">
              <Mail size={16} />
              <span>{CONTACT_INFO.email}</span>
            </div>
            <div className="mc-footer-contact-item">
              <MapPin size={16} />
              <span>{CONTACT_INFO.address}</span>
            </div>
          </div>

          <div>
            <h3 className="mc-footer-heading">Subscribe for Updates</h3>
            <p className="mc-newsletter-copy">
              Get the latest health tips and hospital news.
            </p>
            <form className="mc-newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="mc-newsletter-input"
                placeholder="Your Email"
                aria-label="Your Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (subscribed) setSubscribed(false)
                }}
                required
              />
              <button
                type="submit"
                className="mc-newsletter-submit"
                aria-label="Subscribe"
              >
                <ArrowRight size={17} />
              </button>
            </form>
            {subscribed && (
              <p className="mc-newsletter-feedback">
                Thank you for subscribing to MediCare updates.
              </p>
            )}
          </div>
        </div>

        <div className="mc-footer-bottom">
          <span>© 2026 MediCare. All rights reserved.</span>
          <div className="mc-footer-legal">
            <Link to="/about">Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <Link to="/contact">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
