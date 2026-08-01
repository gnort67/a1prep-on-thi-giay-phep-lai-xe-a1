import { BarChart3, Target, GraduationCap, TrendingUp } from 'lucide-react'
import { useProgress } from '../context/ProgressContext'
import { QUESTIONS } from '../data/questions'
import { CATEGORIES } from '../data/categories'
import ProgressRing from '../components/ui/ProgressRing'

export default function Statistics() {
  const { progress, stats } = useProgress()

  const categoryStats = CATEGORIES.map((cat) => {
    const ids = QUESTIONS.filter((q) => q.cat === cat.id).map((q) => q.id)
    let correct = 0
    let total = 0
    ids.forEach((id) => {
      const s = progress.wrongStats[id]
      if (s) {
        correct += s.correctCount
        total += s.correctCount + s.wrongCount
      }
    })
    return { ...cat, correct, total, pct: total ? Math.round((correct / total) * 100) : 0 }
  })

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">Thống kê học tập</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Theo dõi tiến độ ôn luyện của bạn theo thời gian.</p>
      </div>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MiniStat icon={Target} label="Câu đã luyện" value={stats.totalAnswered} />
        <MiniStat icon={TrendingUp} label="Độ chính xác" value={`${stats.accuracy}%`} />
        <MiniStat icon={GraduationCap} label="Lượt thi thử" value={stats.examsTaken} />
        <MiniStat icon={BarChart3} label="Lượt đạt" value={stats.examsPassed} />
      </section>

      <section className="rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">Độ chính xác theo chủ đề</h2>
        <div className="space-y-4">
          {categoryStats.map((cat) => (
            <div key={cat.id} className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between text-xs font-semibold text-ink-700 dark:text-ink-200">
                  <span className="truncate">{cat.name}</span>
                  <span className="shrink-0 text-ink-400">{cat.total > 0 ? `${cat.correct}/${cat.total}` : 'Chưa luyện'}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all duration-500"
                    style={{ width: `${cat.pct}%` }}
                  />
                </div>
              </div>
              <span className="w-10 shrink-0 text-right text-sm font-bold text-ink-800 dark:text-ink-100">{cat.pct}%</span>
            </div>
          ))}
        </div>
      </section>

      {progress.examHistory.length > 0 && (
        <section className="rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">5 lượt thi gần nhất</h2>
          <div className="flex items-end justify-between gap-2">
            {progress.examHistory.slice(0, 5).reverse().map((exam) => (
              <div key={exam.id} className="flex flex-1 flex-col items-center gap-1.5">
                <ProgressRing
                  value={exam.correctCount}
                  max={exam.total}
                  size={54}
                  strokeWidth={5}
                  colorClass={exam.passed ? 'text-emerald-500' : 'text-rose-500'}
                />
                <span className="text-[10px] text-ink-400">{new Date(exam.date).toLocaleDateString('vi-VN')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function MiniStat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-3.5 dark:border-ink-800 dark:bg-ink-900">
      <Icon size={17} className="text-brand-500" />
      <p className="mt-2 text-xl font-extrabold text-ink-900 dark:text-white">{value}</p>
      <p className="text-[11px] font-medium text-ink-500 dark:text-ink-400">{label}</p>
    </div>
  )
}
