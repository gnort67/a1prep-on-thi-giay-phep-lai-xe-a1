import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

const VARIANTS = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-card',
  secondary: 'bg-ink-100 text-ink-800 hover:bg-ink-200 dark:bg-ink-800 dark:text-ink-100 dark:hover:bg-ink-700',
  outline: 'border border-ink-300 text-ink-700 hover:bg-ink-100 dark:border-ink-700 dark:text-ink-200 dark:hover:bg-ink-800',
  ghost: 'text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800'
}

const SIZES = {
  sm: 'h-9 px-3 text-sm gap-1.5',
  md: 'h-11 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2'
}

export default function Button({
  as: Comp = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  iconRight,
  fullWidth = false,
  className,
  children,
  ...props
}) {
  const isDisabled = disabled || loading
  return (
    <Comp
      disabled={Comp === 'button' ? isDisabled : undefined}
      aria-disabled={isDisabled}
      className={cn(
        'focus-ring inline-flex items-center justify-center rounded-xl font-semibold transition-colors duration-150',
        VARIANTS[variant],
        SIZES[size],
        fullWidth && 'w-full',
        isDisabled && 'pointer-events-none opacity-60',
        className
      )}
      {...props}
    >
      {loading ? (
        <Loader2 size={size === 'lg' ? 20 : 17} className="animate-spin" />
      ) : (
        Icon && <Icon size={size === 'lg' ? 20 : 17} />
      )}
      {children}
      {!loading && iconRight}
    </Comp>
  )
}
