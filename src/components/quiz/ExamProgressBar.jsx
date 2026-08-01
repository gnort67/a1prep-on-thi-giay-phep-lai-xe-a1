import { cn } from '../../utils/cn'

export default function ExamProgressBar({ total, currentIndex, answers, onJump, questions }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Danh sách câu hỏi">
      {Array.from({ length: total }).map((_, i) => {
        const answered = answers[i] !== null && answers[i] !== undefined
        const isCritical = questions?.[i]?.critical
        const isCurrent = i === currentIndex
        return (
          <button
            key={i}
            role="tab"
            aria-selected={isCurrent}
            onClick={() => onJump(i)}
            className={cn(
              'focus-ring flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition-colors',
              isCurrent && 'ring-2 ring-brand-500 ring-offset-1 ring-offset-white dark:ring-offset-ink-950',
              answered
                ? 'bg-brand-500 text-white'
                : isCritical
                  ? 'border border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-300'
                  : 'border border-ink-300 bg-white text-ink-500 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-400'
            )}
          >
            {i + 1}
          </button>
        )
      })}
    </div>
  )
}
