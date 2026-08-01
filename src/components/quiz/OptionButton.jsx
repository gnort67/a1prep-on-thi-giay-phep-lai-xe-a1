import { Check, X } from 'lucide-react'
import { cn } from '../../utils/cn'

const LETTERS = ['A', 'B', 'C', 'D']

export default function OptionButton({ index, text, selected, correctIndex, revealed, onClick, disabled }) {
  const isCorrectOption = revealed && index === correctIndex
  const isWrongSelected = revealed && selected && index !== correctIndex

  return (
    <button
      type="button"
      onClick={() => onClick?.(index)}
      disabled={disabled}
      aria-pressed={selected}
      className={cn(
        'focus-ring flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-150',
        !revealed && !selected && 'border-ink-200 bg-white hover:border-brand-300 hover:bg-brand-50/50 dark:border-ink-700 dark:bg-ink-900 dark:hover:border-brand-600/60 dark:hover:bg-brand-500/5',
        !revealed && selected && 'border-brand-500 bg-brand-50 ring-1 ring-brand-500 dark:bg-brand-500/10',
        isCorrectOption && 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/25',
        isWrongSelected && 'border-rose-500 bg-rose-50 dark:bg-rose-900/25',
        disabled && !revealed && 'cursor-not-allowed opacity-70'
      )}
    >
      <span
        className={cn(
          'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
          !revealed && !selected && 'border-ink-300 text-ink-500 dark:border-ink-600 dark:text-ink-400',
          !revealed && selected && 'border-brand-500 bg-brand-500 text-white',
          isCorrectOption && 'border-emerald-500 bg-emerald-500 text-white',
          isWrongSelected && 'border-rose-500 bg-rose-500 text-white'
        )}
      >
        {isCorrectOption ? <Check size={15} /> : isWrongSelected ? <X size={15} /> : LETTERS[index]}
      </span>
      <span className="flex-1 leading-snug text-ink-800 dark:text-ink-100">{text}</span>
    </button>
  )
}
