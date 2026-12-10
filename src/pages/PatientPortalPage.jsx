import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardList,
  FileText,
  HeartPulse,
  LockKeyhole,
  LogOut,
  MessageCircle,
  Pill,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react'

const SECTIONS = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'results', label: 'Test results', icon: FileText },
  { id: 'medicines', label: 'Medicines', icon: Pill },
  { id: 'health', label: 'Health chart', icon: HeartPulse },
  { id: 'assistant', label: 'Report assistant', icon: MessageCircle },
]

const APPOINTMENTS = [
  {
    date: '18',
    month: 'DEC',
    time: '10:30 AM',
    doctor: 'Dr. Ayesha Rahman',
    specialty: 'Cardiology',
    location: 'Outpatient clinic · Room 204',
    status: 'Confirmed',
  },
  {
    date: '04',
    month: 'NOV',
    time: '09:15 AM',
    doctor: 'Dr. Sameer Khan',
    specialty: 'General medicine',
    location: 'Outpatient clinic · Room 108',
    status: 'Completed',
  },
]

const REPORTS = [
  { name: 'Complete blood count', date: '10 Dec 2026', status: 'Ready', type: 'Blood test' },
  { name: 'Lipid profile', date: '10 Dec 2026', status: 'Ready', type: 'Blood test' },
  { name: 'HbA1c', date: '10 Dec 2026', status: 'Ready', type: 'Blood test' },
]

const MEDICINES = [
  { name: 'Atorvastatin', dose: '10 mg · once daily', note: 'Take in the evening', refill: '12 days left' },
  { name: 'Vitamin D3', dose: '1000 IU · once daily', note: 'Take with a meal', refill: '25 days left' },
]

const VITALS = [
  { label: 'Blood pressure', value: '122/80', unit: 'mmHg', change: 'Within target', trend: 'steady' },
  { label: 'Resting heart rate', value: '72', unit: 'bpm', change: '−3 bpm this month', trend: 'down' },
  { label: 'Weight', value: '68.4', unit: 'kg', change: '+0.2 kg this month', trend: 'up' },
]

const RESULT_GUIDANCE = {
  sugar:
    'HbA1c is an estimate of your average blood sugar over roughly the past three months. This sample report shows 5.8% (reference: below 5.7%). A single result cannot diagnose a condition; ask your clinician what it means for you.',
  hba1c:
    'HbA1c is an estimate of your average blood sugar over roughly the past three months. This sample report shows 5.8% (reference: below 5.7%). A single result cannot diagnose a condition; ask your clinician what it means for you.',
  cholesterol:
    'Your sample lipid profile lists total cholesterol at 186 mg/dL and LDL at 112 mg/dL. Target ranges can differ based on personal health history, so your care team is best placed to interpret these numbers.',
  lipid:
    'Your sample lipid profile lists total cholesterol at 186 mg/dL and LDL at 112 mg/dL. Target ranges can differ based on personal health history, so your care team is best placed to interpret these numbers.',
  blood:
    'A complete blood count measures several types of cells in your blood. The sample report is marked “within expected range.” If you share a specific result name, I can explain what that test generally measures.',
}

function getAssistantReply(question) {
  const text = question.toLowerCase()
  const matchingTopic = Object.keys(RESULT_GUIDANCE).find((topic) => text.includes(topic))
  if (matchingTopic) return RESULT_GUIDANCE[matchingTopic]
  return 'I can explain common terms in the sample reports, such as HbA1c, blood sugar, cholesterol, LDL, or a complete blood count. I cannot diagnose or recommend treatment. For advice about your own health, please contact your care team.'
}

function StatusBadge({ children }) {
  return <span className="portal-status">{children}</span>
}

function PortalLogin({ onLogin }) {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [codeSent, setCodeSent] = useState(false)
  const [error, setError] = useState('')

  const sendCode = (event) => {
    event.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 15) {
      setError('Enter a valid phone number with 10 to 15 digits.')
      return
    }
    setError('')
    setCodeSent(true)
  }

  const verifyCode = (event) => {
    event.preventDefault()
    if (otp !== '123456') {
      setError('That demo code is not correct. Try 123456.')
      return
    }
    setError('')
    onLogin()
  }

  return (
    <section className="mc-page-section portal-login-section">
      <div className="portal-login-card">
        <div className="portal-login-icon"><LockKeyhole size={26} /></div>
        <span className="mc-pill-badge">Secure patient access</span>
        <h1 className="portal-login-title">Welcome to your care</h1>
        <p className="portal-muted">
          Sign in to view your appointments, test results, prescriptions, and health updates.
        </p>

        <div className="portal-demo-notice" role="note">
          <strong>Prototype demo</strong>
          <span>This preview does not send SMS or protect real medical records. Please do not enter real personal health information.</span>
        </div>

        {!codeSent ? (
          <form className="portal-login-form" onSubmit={sendCode}>
            <label htmlFor="portal-phone">Mobile phone number</label>
            <div className="portal-phone-field">
              <span aria-hidden="true">+91</span>
              <input
                autoComplete="tel-national"
                id="portal-phone"
                inputMode="tel"
                onChange={(event) => setPhone(event.target.value)}
                placeholder="98765 43210"
                type="tel"
                value={phone}
                aria-describedby={error ? 'portal-login-error' : 'portal-phone-help'}
                required
              />
            </div>
            <span className="portal-field-help" id="portal-phone-help">
              We would send a one-time code to this number in a live service.
            </span>
            {error && <p className="portal-form-error" id="portal-login-error" role="alert">{error}</p>}
            <button className="mc-btn mc-btn--primary portal-submit" type="submit">
              Send one-time code <ArrowRight size={17} />
            </button>
          </form>
        ) : (
          <form className="portal-login-form" onSubmit={verifyCode}>
            <label htmlFor="portal-otp">Enter your 6-digit code</label>
            <p className="portal-field-help">Demo code: <strong>123456</strong></p>
            <input
              autoComplete="one-time-code"
              className="portal-otp-input"
              id="portal-otp"
              inputMode="numeric"
              maxLength={6}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))}
              pattern="[0-9]{6}"
              placeholder="000000"
              value={otp}
              aria-describedby={error ? 'portal-login-error' : undefined}
              required
            />
            {error && <p className="portal-form-error" id="portal-login-error" role="alert">{error}</p>}
            <button className="mc-btn mc-btn--primary portal-submit" type="submit">
              Verify and continue <ArrowRight size={17} />
            </button>
            <button
              className="portal-text-button"
              onClick={() => {
                setCodeSent(false)
                setOtp('')
                setError('')
              }}
              type="button"
            >
              Change phone number
            </button>
          </form>
        )}

        <div className="portal-login-assurance">
          <ShieldCheck size={18} />
          <span>For a real portal, sign-in and records must be secured by a verified backend.</span>
        </div>
      </div>
    </section>
  )
}

function Overview({ setSection }) {
  return (
    <div className="portal-content-stack">
      <section className="portal-welcome">
        <div>
          <span className="portal-eyebrow">THURSDAY, 10 DECEMBER 2026</span>
          <h1>Good morning, Alex</h1>
          <p>Here’s your health at a glance. You’re in control of your care.</p>
        </div>
        <div className="portal-avatar" aria-label="Patient initials">AJ</div>
      </section>

      <div className="portal-demo-strip">
        <ShieldCheck size={17} />
        <span>Sample patient dashboard · Example records only</span>
      </div>

      <section className="portal-next-visit" aria-labelledby="next-visit-heading">
        <div className="portal-next-visit-icon"><CalendarDays size={23} /></div>
        <div className="portal-next-visit-copy">
          <span className="portal-eyebrow">YOUR NEXT CHECK-UP</span>
          <h2 id="next-visit-heading">Friday, 18 December · 10:30 AM</h2>
          <p>Dr. Ayesha Rahman <span aria-hidden="true">·</span> Cardiology <span aria-hidden="true">·</span> Room 204</p>
        </div>
        <StatusBadge>Confirmed</StatusBadge>
        <button className="portal-inline-link" onClick={() => setSection('appointments')} type="button">
          Details <ChevronRight size={16} />
        </button>
      </section>

      <div className="portal-overview-grid">
        <section className="portal-panel" aria-labelledby="recent-results-heading">
          <div className="portal-panel-heading">
            <div>
              <span className="portal-eyebrow">YOUR HEALTH</span>
              <h2 id="recent-results-heading">Recent test results</h2>
            </div>
            <button className="portal-inline-link" onClick={() => setSection('results')} type="button">
              All results <ChevronRight size={16} />
            </button>
          </div>
          <div className="portal-result-preview">
            <div className="portal-list-icon"><FileText size={18} /></div>
            <div className="portal-list-copy">
              <strong>Complete blood count</strong>
              <span>10 Dec 2026 · Sample report</span>
            </div>
            <StatusBadge>Ready</StatusBadge>
          </div>
          <div className="portal-result-preview">
            <div className="portal-list-icon"><FileText size={18} /></div>
            <div className="portal-list-copy">
              <strong>Lipid profile</strong>
              <span>10 Dec 2026 · Sample report</span>
            </div>
            <StatusBadge>Ready</StatusBadge>
          </div>
        </section>

        <section className="portal-panel portal-chart-preview" aria-labelledby="health-summary-heading">
          <div className="portal-panel-heading">
            <div>
              <span className="portal-eyebrow">YOUR WELL-BEING</span>
              <h2 id="health-summary-heading">Health summary</h2>
            </div>
            <HeartPulse size={22} />
          </div>
          <p className="portal-chart-caption">Blood pressure · last 4 readings</p>
          <MiniChart />
          <button className="portal-inline-link" onClick={() => setSection('health')} type="button">
            View health chart <ChevronRight size={16} />
          </button>
        </section>
      </div>

      <section className="portal-assistant-promo">
        <div className="portal-assistant-icon"><Sparkles size={22} /></div>
        <div>
          <h2>Have questions about a result?</h2>
          <p>Get a plain-language explanation of common test terms. Always follow up with your clinician.</p>
        </div>
        <button className="mc-btn mc-btn--primary" onClick={() => setSection('assistant')} type="button">
          Ask the report assistant <ArrowRight size={16} />
        </button>
      </section>
    </div>
  )
}

function MiniChart() {
  return (
    <div className="portal-mini-chart" role="img" aria-label="Sample blood pressure readings are stable: 124 over 82, 120 over 78, 126 over 80, and 122 over 80 millimeters of mercury.">
      <svg aria-hidden="true" viewBox="0 0 360 112" preserveAspectRatio="none">
        <line x1="0" y1="25" x2="360" y2="25" />
        <line x1="0" y1="56" x2="360" y2="56" />
        <line x1="0" y1="87" x2="360" y2="87" />
        <polyline points="8,42 120,54 240,36 352,48" />
        <circle cx="8" cy="42" r="4" />
        <circle cx="120" cy="54" r="4" />
        <circle cx="240" cy="36" r="4" />
        <circle cx="352" cy="48" r="4" />
      </svg>
      <div className="portal-chart-labels"><span>OCT</span><span>NOV</span><span>DEC</span></div>
    </div>
  )
}

function Appointments() {
  return (
    <div className="portal-content-stack">
      <section className="portal-page-heading">
        <span className="portal-eyebrow">YOUR CARE SCHEDULE</span>
        <h1>Appointments</h1>
        <p>Keep track of your upcoming visits and recent consultations.</p>
      </section>
      <div className="portal-appointments-list">
        {APPOINTMENTS.map((appointment) => (
          <article className="portal-panel portal-appointment-card" key={`${appointment.date}-${appointment.doctor}`}>
            <div className="portal-date-tile">
              <strong>{appointment.date}</strong>
              <span>{appointment.month}</span>
            </div>
            <div className="portal-appointment-info">
              <div className="portal-appointment-topline">
                <h2>{appointment.doctor}</h2>
                <StatusBadge>{appointment.status}</StatusBadge>
              </div>
              <p>{appointment.specialty} <span aria-hidden="true">·</span> {appointment.time}</p>
              <span className="portal-field-help">{appointment.location}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="portal-panel portal-booking-prompt">
        <div>
          <h2>Need another appointment?</h2>
          <p>Choose a specialist and request a convenient time.</p>
        </div>
        <Link className="mc-btn mc-btn--primary" to="/book-appointment">Book an appointment <ArrowRight size={16} /></Link>
      </div>
    </div>
  )
}

function TestResults({ setSection }) {
  return (
    <div className="portal-content-stack">
      <section className="portal-page-heading">
        <span className="portal-eyebrow">YOUR MEDICAL RECORDS</span>
        <h1>Test results</h1>
        <p>Recent reports are listed below. These are sample records for the website preview.</p>
      </section>
      <div className="portal-report-list">
        {REPORTS.map((report) => (
          <article className="portal-panel portal-report-card" key={report.name}>
            <div className="portal-list-icon portal-list-icon--large"><FileText size={21} /></div>
            <div className="portal-list-copy">
              <strong>{report.name}</strong>
              <span>{report.type} <span aria-hidden="true">·</span> {report.date}</span>
            </div>
            <StatusBadge>{report.status}</StatusBadge>
            <button className="portal-inline-link" onClick={() => setSection('assistant')} type="button">
              Ask about this <ChevronRight size={16} />
            </button>
          </article>
        ))}
      </div>
      <div className="portal-note"><ShieldCheck size={18} /><p>A clinician should interpret results in the context of your symptoms and medical history.</p></div>
    </div>
  )
}

function Medicines() {
  return (
    <div className="portal-content-stack">
      <section className="portal-page-heading">
        <span className="portal-eyebrow">YOUR TREATMENT PLAN</span>
        <h1>Medicines</h1>
        <p>Keep your medication instructions close at hand.</p>
      </section>
      <div className="portal-medicine-list">
        {MEDICINES.map((medicine) => (
          <article className="portal-panel portal-medicine-card" key={medicine.name}>
            <div className="portal-list-icon portal-list-icon--large"><Pill size={21} /></div>
            <div className="portal-list-copy">
              <strong>{medicine.name}</strong>
              <span>{medicine.dose}</span>
              <span>{medicine.note}</span>
            </div>
            <div className="portal-refill"><span>{medicine.refill}</span><small>Sample prescription</small></div>
          </article>
        ))}
      </div>
      <div className="portal-note"><Stethoscope size={18} /><p>Do not start, stop, or change a medicine without discussing it with your doctor or pharmacist.</p></div>
    </div>
  )
}

function HealthChart() {
  return (
    <div className="portal-content-stack">
      <section className="portal-page-heading">
        <span className="portal-eyebrow">YOUR HEALTH TRENDS</span>
        <h1>Health chart</h1>
        <p>A simple view of your recorded health measures over time.</p>
      </section>
      <div className="portal-vitals-grid">
        {VITALS.map((vital) => {
          const TrendIcon = vital.trend === 'down' ? ArrowDownRight : ArrowUpRight
          return (
            <article className="portal-panel portal-vital-card" key={vital.label}>
              <span className="portal-vital-label">{vital.label}</span>
              <p className="portal-vital-reading"><strong>{vital.value}</strong> <span>{vital.unit}</span></p>
              <span className={`portal-vital-trend portal-vital-trend--${vital.trend}`}>
                {vital.trend === 'steady' ? <Check size={14} /> : <TrendIcon size={14} />}
                {vital.change}
              </span>
            </article>
          )
        })}
      </div>
      <section className="portal-panel portal-trend-panel">
        <div className="portal-panel-heading">
          <div><span className="portal-eyebrow">OCTOBER — DECEMBER</span><h2>Blood pressure</h2></div>
          <span className="portal-chart-unit">mmHg</span>
        </div>
        <MiniChart />
        <div className="portal-chart-key"><span><i className="portal-key-dot" /> Systolic / diastolic overview</span><span>Sample readings</span></div>
      </section>
      <div className="portal-note"><Activity size={18} /><p>Charts show sample values. Trends alone do not provide a diagnosis—talk with your care team about concerns.</p></div>
    </div>
  )
}

function ReportAssistant() {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'assistant',
      text: 'Hi, I can explain common terms in the sample reports. Try asking “What is HbA1c?” or “What does cholesterol mean?”',
    },
  ])

  const askQuestion = (event) => {
    event.preventDefault()
    const trimmed = question.trim()
    if (!trimmed) return
    const nextId = Date.now()
    setMessages((current) => [
      ...current,
      { id: nextId, from: 'patient', text: trimmed },
      { id: nextId + 1, from: 'assistant', text: getAssistantReply(trimmed) },
    ])
    setQuestion('')
  }

  const askSuggested = (suggestion) => {
    setQuestion(suggestion)
  }

  return (
    <div className="portal-content-stack">
      <section className="portal-page-heading">
        <span className="portal-eyebrow">PLAIN-LANGUAGE SUPPORT</span>
        <h1>Report assistant</h1>
        <p>Ask what common test names and terms usually mean.</p>
      </section>
      <section className="portal-assistant-card" aria-label="Sample report assistant">
        <div className="portal-chat-header">
          <div className="portal-assistant-icon"><Sparkles size={21} /></div>
          <div><strong>MediCare report assistant</strong><span>Demo guide · Not a clinician</span></div>
        </div>
        <div className="portal-chat-disclaimer">
          <ShieldCheck size={17} />
          <p>This prototype uses preset examples, not a medical AI service. Do not share personal or identifying health details here.</p>
        </div>
        <div className="portal-chat-messages" aria-live="polite" aria-relevant="additions">
          {messages.map((message) => (
            <div className={`portal-chat-message portal-chat-message--${message.from}`} key={message.id}>
              <span>{message.from === 'assistant' ? 'Assistant' : 'You'}</span>
              <p>{message.text}</p>
            </div>
          ))}
        </div>
        <div className="portal-suggestions" aria-label="Suggested questions">
          <button onClick={() => askSuggested('What is HbA1c?')} type="button">What is HbA1c?</button>
          <button onClick={() => askSuggested('What does cholesterol mean?')} type="button">Explain cholesterol</button>
          <button onClick={() => askSuggested('What is a blood count?')} type="button">What is a blood count?</button>
        </div>
        <form className="portal-chat-form" onSubmit={askQuestion}>
          <label className="portal-visually-hidden" htmlFor="portal-question">Ask about a test result</label>
          <input
            id="portal-question"
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask a general question about a test..."
            value={question}
          />
          <button aria-label="Send question" className="mc-btn mc-btn--primary" type="submit">
            Ask <ArrowRight size={16} />
          </button>
        </form>
        <p className="portal-chat-footnote">For urgent symptoms, call emergency services. For personal results, contact your clinician.</p>
      </section>
    </div>
  )
}

function PortalDashboard() {
  const [activeSection, setActiveSection] = useState('overview')

  const renderSection = () => {
    switch (activeSection) {
      case 'appointments':
        return <Appointments />
      case 'results':
        return <TestResults setSection={setActiveSection} />
      case 'medicines':
        return <Medicines />
      case 'health':
        return <HealthChart />
      case 'assistant':
        return <ReportAssistant />
      default:
        return <Overview setSection={setActiveSection} />
    }
  }

  return (
    <div className="portal-dashboard">
      <aside className="portal-sidebar">
        <div className="portal-sidebar-label">PATIENT PORTAL</div>
        <nav aria-label="Patient portal">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              aria-current={activeSection === id ? 'page' : undefined}
              className={`portal-nav-item ${activeSection === id ? 'is-active' : ''}`}
              key={id}
              onClick={() => setActiveSection(id)}
              type="button"
            >
              <Icon size={18} />
              <span>{label}</span>
              {activeSection === id && <ChevronRight aria-hidden="true" className="portal-nav-chevron" size={15} />}
            </button>
          ))}
        </nav>
        <div className="portal-sidebar-help">
          <div className="portal-help-icon"><ClipboardList size={18} /></div>
          <strong>Need help?</strong>
          <p>Our patient care team is here for you.</p>
          <a href="tel:+919876543210">Call patient desk</a>
        </div>
      </aside>

      <div className="portal-main">
        <header className="portal-topbar">
          <div className="portal-breadcrumb"><span>Patient portal</span><ChevronRight size={14} /><strong>{SECTIONS.find((section) => section.id === activeSection)?.label}</strong></div>
          <div className="portal-user">
            <div className="portal-user-avatar" aria-hidden="true">AJ</div>
            <span>Alex Johnson</span>
            <span className="portal-demo-label">DEMO</span>
          </div>
        </header>
        <div className="portal-main-content">{renderSection()}</div>
      </div>
    </div>
  )
}

export default function PatientPortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <section className="portal-page" aria-label="Patient portal">
      {isLoggedIn ? (
        <>
          <div className="portal-dashboard-actions">
            <Link className="portal-back-link" to="/"><ArrowRight size={15} /> Back to MediCare</Link>
            <button className="portal-logout" onClick={() => setIsLoggedIn(false)} type="button"><LogOut size={16} /> Sign out</button>
          </div>
          <PortalDashboard />
        </>
      ) : (
        <>
          <div className="portal-login-brand">
            <span className="portal-brand-mark"><HeartPulse size={20} /></span>
            <span>MediCare <small>PATIENT PORTAL</small></span>
          </div>
          <PortalLogin onLogin={() => setIsLoggedIn(true)} />
        </>
      )}
    </section>
  )
}
