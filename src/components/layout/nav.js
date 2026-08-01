import { Home, BookOpen, GraduationCap, Signpost, BarChart3 } from 'lucide-react'

export const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ', icon: Home, exact: true },
  { to: '/practice', label: 'Ôn tập', icon: BookOpen },
  { to: '/exam', label: 'Thi thử', icon: GraduationCap },
  { to: '/signs', label: 'Biển báo', icon: Signpost },
  { to: '/stats', label: 'Thống kê', icon: BarChart3 }
]
