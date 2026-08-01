import { Link, useSearchParams } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { Shuffle, Bookmark, RotateCcw, TriangleAlert, ChevronRight } from 'lucide-react'
import { CATEGORIES } from '../data/categories'
import { QUESTIONS } from '../data/questions'
import { useProgress } from '../context/ProgressContext'

export default function Practice() {
  const [params] = useSearchParams()
  const highlightMode = params.get('mode')
  const { progress, stats } = useProgress()

  const wrongCount = stats.weakQuestionIds.length
  const bookmarkCount = progress.bookmarks.length
  const criticalCount = QUESTIONS.filter((q) => q.critical).length

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">Ôn tập</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Chọn bộ câu hỏi phù hợp với nhu cầu ôn luyện của bạn.</p>
      </div>

      <section className="grid gap-3 sm:grid-cols-2">
        <SpecialCard
          to="/practice/session?mode=all"
          icon={Shuffle}
          title="Ôn ngẫu nhiên tất cả"
          desc={`${QUESTIONS.length} câu hỏi, xáo trộn thứ tự mỗi lượt.`}
        />
        <SpecialCard
          to="/practice/session?mode=critical"
          icon={TriangleAlert}
          title="Câu điểm liệt"
          desc={`${criticalCount} câu tình huống mất an toàn giao thông nghiêm trọng.`}
          highlight={highlightMode === 'critical'}
          tone="warning"
        />
        <SpecialCard
          to="/practice/session?mode=wrong"
          icon={RotateCcw}
          title="Câu đang làm sai"
          desc={wrongCount > 0 ? `${wrongCount} câu cần luyện lại.` : 'Chưa có câu nào cần luyện lại.'}
          disabled={wrongCount === 0}
        />
        <SpecialCard
          to="/practice/session?mode=bookmarks"
          icon={Bookmark}
          title="Câu đã lưu"
          desc={bookmarkCount > 0 ? `${bookmarkCount} câu đã đánh dấu.` : 'Chưa lưu câu hỏi nào.'}
          disabled={bookmarkCount === 0}
        />
      </section>

      <section>
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">Theo chủ đề</h2>
        <div className="space-y-2.5">
          {CATEGORIES.map((cat) => {
            const Icon = Icons[cat.icon] || Icons.BookOpen
            const count = QUESTIONS.filter((q) => q.cat === cat.id).length
            return (
              <Link
                key={cat.id}
                to={`/practice/session?mode=category&cat=${cat.id}`}
                className="focus-ring flex items-center gap-3 rounded-2xl border border-ink-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-card dark:border-ink-800 dark:bg-ink-900"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                  <Icon size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink-900 dark:text-white">{cat.name}</p>
                  <p className="mt-0.5 text-xs leading-snug text-ink-500 dark:text-ink-400">{cat.description}</p>
                </div>
                <span className="shrink-0 rounded-full bg-ink-100 px-2 py-1 text-xs font-bold text-ink-600 dark:bg-ink-800 dark:text-ink-300">
                  {count}
                </span>
                <ChevronRight size={18} className="shrink-0 text-ink-300 dark:text-ink-600" />
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function SpecialCard({ to, icon: Icon, title, desc, tone, disabled, highlight }) {
  const content = (
    <>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          tone === 'warning'
            ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
            : 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400'
        }`}
      >
        <Icon size={19} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-bold text-ink-900 dark:text-white">{title}</p>
        <p className="mt-0.5 text-xs leading-snug text-ink-500 dark:text-ink-400">{desc}</p>
      </div>
    </>
  )

  if (disabled) {
    return (
      <div className="flex cursor-not-allowed items-start gap-3 rounded-2xl border border-dashed border-ink-200 bg-ink-50 p-4 opacity-70 dark:border-ink-800 dark:bg-ink-900/40">
        {content}
      </div>
    )
  }

  return (
    <Link
      to={to}
      className={`focus-ring flex items-start gap-3 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-card dark:bg-ink-900 ${
        highlight ? 'border-amber-300 bg-amber-50/60 dark:border-amber-700' : 'border-ink-200 bg-white dark:border-ink-800'
      }`}
    >
      {content}
    </Link>
  )
}
