import { Bookmark, TriangleAlert, Info } from 'lucide-react'
import OptionButton from './OptionButton'
import { useProgress } from '../../context/ProgressContext'
import { CATEGORY_MAP } from '../../data/categories'
import { cn } from '../../utils/cn'

export default function QuestionCard({ question, index, total, selected, revealed, onSelect, disabled, showBookmark = true }) {
  const { toggleBookmark, isBookmarked } = useProgress()
  const bookmarked = isBookmarked(question.id)
  const category = CATEGORY_MAP[question.cat]
  const isCorrect = revealed && selected === question.answer

  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-card dark:border-ink-800 dark:bg-ink-900">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-500 dark:text-ink-400">
          <span className="rounded-full bg-ink-100 px-2.5 py-1 dark:bg-ink-800">
            Câu {index + 1}/{total}
          </span>
          {category && (
            <span className="rounded-full bg-ink-100 px-2.5 py-1 dark:bg-ink-800">{category.short}</span>
          )}
          {question.critical && (
            <span className="flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
              <TriangleAlert size={12} /> Điểm liệt
            </span>
          )}
        </div>
        {showBookmark && (
          <button
            onClick={() => toggleBookmark(question.id)}
            className="focus-ring shrink-0 rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-amber-500 dark:hover:bg-ink-800"
            aria-label={bookmarked ? 'Bỏ lưu câu hỏi' : 'Lưu câu hỏi'}
            aria-pressed={bookmarked}
          >
            <Bookmark size={19} className={cn(bookmarked && 'fill-amber-400 text-amber-500')} />
          </button>
        )}
      </div>

      <p className="mb-4 text-[15px] font-semibold leading-relaxed text-ink-900 dark:text-white">{question.question}</p>

      <div className="space-y-2.5">
        {question.options.map((opt, i) => (
          <OptionButton
            key={i}
            index={i}
            text={opt}
            selected={selected === i}
            correctIndex={question.answer}
            revealed={revealed}
            disabled={disabled}
            onClick={() => onSelect?.(i)}
          />
        ))}
      </div>

      {revealed && question.note && (
        <div
          className={cn(
            'mt-4 flex gap-2 rounded-xl border p-3 text-sm leading-relaxed',
            isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-900/20 dark:text-emerald-200'
              : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/50 dark:bg-amber-900/20 dark:text-amber-200'
          )}
        >
          <Info size={17} className="mt-0.5 shrink-0" />
          <p>{question.note}</p>
        </div>
      )}
    </div>
  )
}
