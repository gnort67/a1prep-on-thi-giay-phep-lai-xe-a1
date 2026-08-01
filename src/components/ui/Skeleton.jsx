import { cn } from '../../utils/cn'

export function Skeleton({ className }) {
  return <div className={cn('skeleton animate-shimmer rounded-lg', className)} aria-hidden="true" />
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-4 dark:border-ink-800 dark:bg-ink-900">
      <Skeleton className="mb-3 h-5 w-2/3" />
      <Skeleton className="mb-2 h-3.5 w-full" />
      <Skeleton className="h-3.5 w-4/5" />
    </div>
  )
}

export function QuestionSkeleton() {
  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
      <Skeleton className="mb-4 h-4 w-24" />
      <Skeleton className="mb-2 h-5 w-full" />
      <Skeleton className="mb-6 h-5 w-3/4" />
      <div className="space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-12 w-full rounded-xl" />
        ))}
      </div>
    </div>
  )
}

export function ListSkeleton({ rows = 5 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-16 w-full rounded-xl" />
      ))}
    </div>
  )
}
