import { Link, useLocation } from 'react-router-dom'
import { Settings, ShieldCheck } from 'lucide-react'
import { NAV_ITEMS } from './nav'
import { cn } from '../../utils/cn'

export default function Header() {
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200/70 bg-white/85 backdrop-blur-md dark:border-ink-800/70 dark:bg-ink-950/85">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="focus-ring flex items-center gap-2 rounded-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 text-brand-500 dark:bg-brand-500 dark:text-ink-950">
            <ShieldCheck size={18} strokeWidth={2.4} />
          </span>
          <span className="text-[15px] font-extrabold tracking-tight text-ink-900 dark:text-white">
            A1<span className="text-brand-500">Prep</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'focus-ring flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'
                    : 'text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800'
                )}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <Link
          to="/settings"
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 dark:text-ink-400 dark:hover:bg-ink-800"
          aria-label="Cài đặt"
        >
          <Settings size={19} />
        </Link>
      </div>
    </header>
  )
}
