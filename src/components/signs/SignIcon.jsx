// Vẽ biểu tượng biển báo bằng SVG thuần theo đúng hình dạng/màu sắc quy chuẩn
// (không dùng ảnh chụp biển thật) để minh họa cho từng nhóm biển báo.

const GLYPHS = {
  cam: (
    <line x1="18" y1="18" x2="46" y2="46" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
  ),
  'nguy-hiem': <circle cx="32" cy="40" r="3.4" fill="#0f172a" />,
  'hieu-lenh': (
    <path d="M32 16 L32 44 M22 34 L32 44 L42 34" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  ),
  'chi-dan': (
    <path d="M20 32 H44 M36 24 L44 32 L36 40" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  ),
  phu: <rect x="22" y="26" width="20" height="12" rx="2" fill="#0f172a" />
}

export default function SignIcon({ group, size = 56 }) {
  const common = { width: size, height: size, viewBox: '0 0 64 64' }

  if (group === 'cam') {
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="29" fill="white" stroke="#dc2626" strokeWidth="5" />
        {GLYPHS.cam}
      </svg>
    )
  }
  if (group === 'nguy-hiem') {
    return (
      <svg {...common}>
        <polygon points="32,6 60,54 4,54" fill="#fde047" stroke="#dc2626" strokeWidth="5" strokeLinejoin="round" />
        {GLYPHS['nguy-hiem']}
      </svg>
    )
  }
  if (group === 'hieu-lenh') {
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="29" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
        {GLYPHS['hieu-lenh']}
      </svg>
    )
  }
  if (group === 'chi-dan') {
    return (
      <svg {...common}>
        <rect x="4" y="10" width="56" height="44" rx="6" fill="#2563eb" stroke="#1e3a8a" strokeWidth="2" />
        {GLYPHS['chi-dan']}
      </svg>
    )
  }
  // phu (biển phụ)
  return (
    <svg {...common}>
      <rect x="4" y="14" width="56" height="36" rx="4" fill="white" stroke="#0f172a" strokeWidth="3" />
      {GLYPHS.phu}
    </svg>
  )
}
