export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Departments', to: '/departments' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

export const HERO_FEATURES = [
  {
    id: 'emergency',
    title: '24/7 Emergency Care',
    icon: 'emergency',
    to: '/services',
  },
  {
    id: 'doctors',
    title: 'Expert Doctors & Specialists',
    icon: 'doctor',
    to: '/doctors',
  },
  {
    id: 'facilities',
    title: 'Advanced Facilities & Technology',
    icon: 'facilities',
    to: '/about',
  },
  {
    id: 'portal',
    title: 'Online Appointment Booking',
    icon: 'portal',
    to: '/book-appointment',
  },
]

export const ABOUT_STATS = [
  { id: 'patients', value: '50k+', label: 'Happy Patients', icon: 'users' },
  { id: 'rating', value: '4.8', label: 'Patient Rating', icon: 'star' },
  { id: 'years', value: '15+', label: 'Years of Excellence', icon: 'award' },
]

export const DEPARTMENTS = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    icon: 'cardiology',
    summary:
      'Comprehensive heart care including preventive diagnostics, interventional cardiology, and cardiac rehabilitation.',
    specialists: 12,
  },
  {
    id: 'neurology',
    name: 'Neurology',
    icon: 'neurology',
    summary:
      'Specialized treatment for stroke, epilepsy, migraine, movement disorders, and complex brain and spine conditions.',
    specialists: 9,
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    icon: 'pediatrics',
    summary:
      'Compassionate medical care for newborns, children, and adolescents including immunizations and developmental support.',
    specialists: 11,
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    icon: 'orthopedics',
    summary:
      'Joint replacement, sports medicine, arthroscopy, and trauma reconstruction led by experienced orthopedic surgeons.',
    specialists: 10,
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    icon: 'dermatology',
    summary:
      'Clinical and cosmetic dermatology treating skin, hair, and nail conditions with modern laser and light therapies.',
    specialists: 7,
  },
  {
    id: 'pulmonology',
    name: 'Pulmonology',
    icon: 'pulmonology',
    summary:
      'Advanced respiratory care for asthma, COPD, sleep disorders, and critical pulmonary infections.',
    specialists: 8,
  },
]

export const DOCTORS = [
  {
    id: 'ayesha-rahman',
    name: 'Dr. Ayesha Rahman',
    specialty: 'Cardiologist',
    department: 'Cardiology',
    experience: '12+ Years',
    qualification: 'MD, DM (Cardiology)',
    availability: 'Mon - Sat · 9:00 AM - 4:00 PM',
    imageKey: 'ayesha',
  },
  {
    id: 'sameer-khan',
    name: 'Dr. Sameer Khan',
    specialty: 'Neurologist',
    department: 'Neurology',
    experience: '14+ Years',
    qualification: 'MD, DM (Neurology)',
    availability: 'Mon - Fri · 10:00 AM - 5:00 PM',
    imageKey: 'sameer',
  },
  {
    id: 'fathima-noushad',
    name: 'Dr. Fathima Noushad',
    specialty: 'Pediatrician',
    department: 'Pediatrics',
    experience: '10+ Years',
    qualification: 'MBBS, MD (Pediatrics)',
    availability: 'Mon - Sat · 8:30 AM - 3:30 PM',
    imageKey: 'fathima',
  },
  {
    id: 'robert-lewis',
    name: 'Dr. Robert Lewis',
    specialty: 'Orthopedic Surgeon',
    department: 'Orthopedics',
    experience: '16+ Years',
    qualification: 'MS (Ortho), MCh',
    availability: 'Tue - Sat · 9:30 AM - 4:30 PM',
    imageKey: 'robert',
  },
  {
    id: 'meera-nair',
    name: 'Dr. Meera Nair',
    specialty: 'Dermatologist',
    department: 'Dermatology',
    experience: '9+ Years',
    qualification: 'MD (Dermatology)',
    availability: 'Mon - Fri · 10:00 AM - 4:00 PM',
    imageKey: 'ayesha',
  },
  {
    id: 'arjun-menon',
    name: 'Dr. Arjun Menon',
    specialty: 'Pulmonologist',
    department: 'Pulmonology',
    experience: '11+ Years',
    qualification: 'MD, DM (Pulmonary Medicine)',
    availability: 'Mon - Sat · 11:00 AM - 6:00 PM',
    imageKey: 'sameer',
  },
]

export const CTA_SLIDES = [
  {
    id: 'appointment',
    title: 'Book Your Appointment Today',
    description:
      'Quick and easy appointment booking. Get the care you need, when you need it.',
    ctaLabel: 'Book Now',
    ctaTo: '/book-appointment',
  },
  {
    id: 'checkup',
    title: 'Preventive Health Checkups',
    description:
      'Comprehensive full-body screening packages tailored for every age group and lifestyle.',
    ctaLabel: 'Explore Services',
    ctaTo: '/services',
  },
  {
    id: 'emergency',
    title: '24/7 Emergency & Trauma Care',
    description:
      'Immediate critical care with dedicated ambulance dispatch and round-the-clock specialists.',
    ctaLabel: 'Contact Us',
    ctaTo: '/contact',
  },
]

export const SERVICES_LIST = [
  {
    id: 'emergency-care',
    title: 'Emergency Care',
    description:
      'Round-the-clock trauma, cardiac, and critical emergency response staffed by senior emergency physicians.',
    tag: '24/7 Available',
  },
  {
    id: 'health-checkups',
    title: 'Health Checkups',
    description:
      'Executive, cardiac, diabetic, and senior citizen wellness screening packages with same-day physician review.',
    tag: 'Preventive',
  },
  {
    id: 'laboratory',
    title: 'Laboratory',
    description:
      'NABL-accredited automated diagnostics for hematology, biochemistry, microbiology, and molecular testing.',
    tag: 'Fast Results',
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy',
    description:
      '24-hour in-house hospital pharmacy stocked with authentic prescription medications and surgical supplies.',
    tag: 'In-House',
  },
  {
    id: 'telemedicine',
    title: 'Telemedicine',
    description:
      'Consult MediCare specialists from home via secure HD video visits with digital prescriptions.',
    tag: 'Online Visit',
  },
  {
    id: 'medical-records',
    title: 'Medical Records',
    description:
      'Instant digital access to your lab reports, imaging summaries, prescriptions, and visit history.',
    tag: 'Patient Portal',
  },
]

export const CONTACT_INFO = {
  phone: '+91 98765 43210',
  email: 'info@medicare.com',
  address: 'MediCare Hospital, Kochi, Kerala - 682001',
}
