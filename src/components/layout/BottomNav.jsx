import { Link, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from './nav'
import { cn } from '../../utils/cn'

export default function BottomNav() {
  const location = useLocation()

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] dark:border-ink-800 dark:bg-ink-950/95 lg:hidden"
      aria-label="Điều hướng chính"
    >
      <div className="mx-auto flex max-w-6xl items-stretch justify-between px-1">
        {NAV_ITEMS.map((item) => {
          const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to)
          return (
            <Link
              key={item.to}
              to={item.to}
              className="focus-ring flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium"
            >
              <item.icon
                size={21}
                strokeWidth={active ? 2.5 : 2}
                className={cn('transition-colors', active ? 'text-brand-600 dark:text-brand-400' : 'text-ink-400 dark:text-ink-500')}
              />
              <span className={cn(active ? 'text-brand-600 dark:text-brand-400' : 'text-ink-500 dark:text-ink-500')}>
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
