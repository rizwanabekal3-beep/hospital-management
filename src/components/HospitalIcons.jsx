export function MediCareLogoMark({ light = false, size = 34 }) {
  const primary = light ? '#46b5ad' : '#0f7b78'
  const accent = light ? '#9be0da' : '#6cc3bd'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15 5.5C15 4.11929 16.1193 3 17.5 3H22.5C23.8807 3 25 4.11929 25 5.5V15H34.5C35.8807 15 37 16.1193 37 17.5V22.5C37 23.8807 35.8807 25 34.5 25H25V34.5C25 35.8807 23.8807 37 22.5 37H17.5C16.1193 37 15 35.8807 15 34.5V25H5.5C4.11929 25 3 23.8807 3 22.5V17.5C3 16.1193 4.11929 15 5.5 15H15V5.5Z"
        fill={primary}
      />
      <path
        d="M19.5 12H23.5C24.8807 12 26 13.1193 26 14.5V25.5C26 26.8807 24.8807 28 23.5 28H19.5V12Z"
        fill={accent}
        fillOpacity="0.38"
      />
      <path
        d="M10.5 20.5H15L17.4 15.5L20.5 24.5L23 18.5L24.8 20.5H29.5"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function FeatureIcon({ type }) {
  switch (type) {
    case 'emergency':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 5V8M9.5 8.5L11.5 10.5M26.5 8.5L24.5 10.5M5 17H8M28 17H31" stroke="#0d7a78" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 24V17.5C12 14.1863 14.6863 11.5 18 11.5C21.3137 11.5 24 14.1863 24 17.5V24H12Z" fill="#0d7a78" fillOpacity="0.16" stroke="#0d7a78" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 24H26C27.1046 24 28 24.8954 28 26V28H8V26C8 24.8954 8.89543 24 10 24Z" fill="#0d7a78" />
          <path d="M16 17.5H20M18 15.5V19.5" stroke="#0d7a78" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'doctor':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="11.5" r="5" fill="#0d7a78" fillOpacity="0.16" stroke="#0d7a78" strokeWidth="2" />
          <path d="M9 29C9 23.4772 13.0294 19 18 19C22.9706 19 27 23.4772 27 29" fill="#0d7a78" fillOpacity="0.16" stroke="#0d7a78" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 20.5V24.5C14 26.433 15.567 28 17.5 28C19.433 28 21 26.433 21 24.5V22" stroke="#0d7a78" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="21.5" cy="21" r="1.8" fill="#0d7a78" />
          <path d="M15.5 7.5H20.5" stroke="#0d7a78" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'facilities':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="5.5" y="7.5" width="25" height="17.5" rx="3" fill="#0d7a78" fillOpacity="0.16" stroke="#0d7a78" strokeWidth="2" />
          <path d="M9.5 16.5H13.5L15.8 12L19 20.5L21.5 15L23.2 16.5H26.5" stroke="#0d7a78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 25V29M21 25V29M12 29H24" stroke="#0d7a78" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'portal':
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="6" y="8" width="24" height="21" rx="3.5" fill="#0d7a78" fillOpacity="0.16" stroke="#0d7a78" strokeWidth="2" />
          <path d="M6 14H30" stroke="#0d7a78" strokeWidth="2" />
          <path d="M12 5.5V9.5M24 5.5V9.5" stroke="#0d7a78" strokeWidth="2" strokeLinecap="round" />
          <rect x="11.5" y="17.5" width="3.5" height="3.5" rx="0.8" fill="#0d7a78" />
          <rect x="17.5" y="17.5" width="3.5" height="3.5" rx="0.8" fill="#0d7a78" />
          <rect x="11.5" y="23" width="3.5" height="3.5" rx="0.8" fill="#0d7a78" />
          <path d="M18 24.8L20 26.8L24.5 22.3" stroke="#0d7a78" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
  }
}

export function DepartmentIcon({ type }) {
  switch (type) {
    case 'cardiology':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M18 30.5C18 30.5 6 22.7 6 13.7C6 9.8 9.1 6.7 12.9 6.7C15.2 6.7 17.2 7.8 18 9.6C18.8 7.8 20.8 6.7 23.1 6.7C26.9 6.7 30 9.8 30 13.7C30 22.7 18 30.5 18 30.5Z"
            fill="#0d7a78"
            fillOpacity="0.15"
            stroke="#0d7a78"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M10.5 17.5H14L16.3 13.5L19 21L21.3 16L22.8 17.5H25.5" stroke="#0d7a78" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'neurology':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M17.5 8.5C14.2 8.5 11.5 10.6 11.2 13.5C8.9 14.1 7.5 16.1 7.5 18.5C7.5 20.8 8.9 22.7 11 23.4C11.4 26 13.7 28 16.5 28H17.5V8.5Z"
            fill="#0d7a78"
            fillOpacity="0.15"
            stroke="#0d7a78"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 8.5C21.8 8.5 24.5 10.6 24.8 13.5C27.1 14.1 28.5 16.1 28.5 18.5C28.5 20.8 27.1 22.7 25 23.4C24.6 26 22.3 28 19.5 28H18.5V8.5Z"
            fill="#0d7a78"
            fillOpacity="0.15"
            stroke="#0d7a78"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M13 14.5C14.5 14.5 15 16 14 17.2M23 14.5C21.5 14.5 21 16 22 17.2M13.5 21.5C15 21.5 15.5 20.2 14.8 19.3M22.5 21.5C21 21.5 20.5 20.2 21.2 19.3" stroke="#0d7a78" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'pediatrics':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="19" r="9.5" fill="#0d7a78" fillOpacity="0.15" stroke="#0d7a78" strokeWidth="2" />
          <path d="M8.5 17C6.8 17 6 18.2 6 19.5C6 20.8 6.8 22 8.5 22M27.5 17C29.2 17 30 18.2 30 19.5C30 20.8 29.2 22 27.5 22" stroke="#0d7a78" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M18 9.5C18 7.5 19.5 6 21 6C22 6 22.6 6.8 22.2 7.7C21.7 8.8 20.2 9.5 18 9.5Z" stroke="#0d7a78" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14.5" cy="18.2" r="1.2" fill="#0d7a78" />
          <circle cx="21.5" cy="18.2" r="1.2" fill="#0d7a78" />
          <path d="M15.2 22.2C16 23.4 17 24 18 24C19 24 20 23.4 20.8 22.2" stroke="#0d7a78" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'orthopedics':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M23.5 7.5C24.8 6.2 27 6.3 28.2 7.6C29.4 8.8 29.3 10.8 28.1 12C29.4 13.2 29.5 15.3 28.2 16.6C26.9 17.9 24.8 17.9 23.5 16.6L16.6 23.5C17.9 24.8 17.9 26.9 16.6 28.2C15.3 29.5 13.2 29.4 12 28.1C10.8 29.3 8.8 29.4 7.6 28.2C6.3 27 6.2 24.8 7.5 23.5C6.2 22.2 6.2 20.1 7.5 18.8C8.8 17.5 10.9 17.5 12.2 18.8L19.1 11.9C17.8 10.6 17.8 8.5 19.1 7.2C20.4 5.9 22.5 6 23.5 7.5Z"
            fill="#0d7a78"
            fillOpacity="0.15"
            stroke="#0d7a78"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'dermatology':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M6 21C10 18.5 14 17.5 18 17.5C22 17.5 26 18.5 30 21" stroke="#0d7a78" strokeWidth="2" strokeLinecap="round" />
          <path d="M6 27C10 25 14 24.2 18 24.2C22 24.2 26 25 30 27" stroke="#0d7a78" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" />
          <path d="M18 22V8.5M18 14L23.5 9.5" stroke="#0d7a78" strokeWidth="2" strokeLinecap="round" />
          <circle cx="11.5" cy="12" r="1.3" fill="#0d7a78" />
          <circle cx="25.5" cy="13.5" r="1.3" fill="#0d7a78" />
        </svg>
      )
    case 'pulmonology':
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 7V17M18 15L13 19M18 15L23 19" stroke="#0d7a78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M15.5 14.5C12.5 13.5 8.5 16.5 7.5 22C6.8 26 8.5 28.5 11.5 28.5C14 28.5 15.5 27 15.5 24.5V14.5Z"
            fill="#0d7a78"
            fillOpacity="0.15"
            stroke="#0d7a78"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 14.5C23.5 13.5 27.5 16.5 28.5 22C29.2 26 27.5 28.5 24.5 28.5C22 28.5 20.5 27 20.5 24.5V14.5Z"
            fill="#0d7a78"
            fillOpacity="0.15"
            stroke="#0d7a78"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}

export function HeartbeatLine({ className = '', stroke = '#0d7a78', opacity = 0.25 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 260 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 36H58L72 24L86 44L104 8L122 54L138 28L150 36H258"
        stroke={stroke}
        strokeOpacity={opacity}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
