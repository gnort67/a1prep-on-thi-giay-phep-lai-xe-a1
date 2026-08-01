import { Link } from 'react-router-dom'
import { BookOpen, GraduationCap, Signpost, Bookmark, TriangleAlert, ArrowRight, History as HistoryIcon } from 'lucide-react'
import { useProgress } from '../context/ProgressContext'
import { QUESTIONS } from '../data/questions'
import ProgressRing from '../components/ui/ProgressRing'

export default function Home() {
  const { stats, progress } = useProgress()
  const criticalCount = QUESTIONS.filter((q) => q.critical).length
  const lastExam = progress.examHistory[0]

  return (
    <div className="space-y-6 pb-4">
      <section className="overflow-hidden rounded-2xl bg-ink-900 p-6 text-white shadow-pop sm:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-400">Ôn thi bằng lái xe A1</p>
        <h1 className="mt-2 max-w-md text-2xl font-extrabold leading-tight sm:text-3xl">
          Vững lý thuyết,<br /> tự tin ra đường.
        </h1>
        <p className="mt-2 max-w-sm text-sm text-ink-300">
          {QUESTIONS.length} câu hỏi bám sát 5 nhóm kiến thức thi sát hạch A1, có bộ đề thi thử 25 câu mô phỏng đúng cấu trúc thực tế.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/exam"
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-bold text-ink-950 transition hover:bg-brand-400"
          >
            <GraduationCap size={18} /> Thi thử ngay
          </Link>
          <Link
            to="/practice"
            className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            <BookOpen size={18} /> Ôn tập theo chủ đề
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Đã luyện" value={stats.totalAnswered} icon={BookOpen} />
        <StatCard label="Độ chính xác" value={`${stats.accuracy}%`} icon={GraduationCap} />
        <StatCard label="Lượt thi thử" value={stats.examsTaken} icon={HistoryIcon} />
        <StatCard label="Câu đã lưu" value={progress.bookmarks.length} icon={Bookmark} />
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <QuickLink
          to="/signs"
          icon={Signpost}
          title="Thư viện biển báo"
          desc="Tra cứu nhanh biển cấm, nguy hiểm, hiệu lệnh, chỉ dẫn."
        />
        <QuickLink
          to="/practice?mode=critical"
          icon={TriangleAlert}
          title={`${criticalCount} câu điểm liệt`}
          desc="Trả lời sai bất kỳ câu nào trong nhóm này là không đạt."
          tone="warning"
        />
      </section>

      {lastExam && (
        <section className="rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">Lần thi thử gần nhất</p>
              <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
                {new Date(lastExam.date).toLocaleString('vi-VN')}
              </p>
            </div>
            <ProgressRing
              value={lastExam.correctCount}
              max={lastExam.total}
              size={72}
              strokeWidth={7}
              colorClass={lastExam.passed ? 'text-emerald-500' : 'text-rose-500'}
              label={`/${lastExam.total}`}
            />
          </div>
          <Link
            to="/history"
            className="focus-ring mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
          >
            Xem lịch sử thi thử <ArrowRight size={15} />
          </Link>
        </section>
      )}
    </div>
  )
}

function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-3.5 dark:border-ink-800 dark:bg-ink-900">
      <Icon size={17} className="text-brand-500" />
      <p className="mt-2 text-xl font-extrabold text-ink-900 dark:text-white">{value}</p>
      <p className="text-[11px] font-medium text-ink-500 dark:text-ink-400">{label}</p>
    </div>
  )
}

function QuickLink({ to, icon: Icon, title, desc, tone }) {
  return (
    <Link
      to={to}
      className="focus-ring flex items-start gap-3 rounded-2xl border border-ink-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-card dark:border-ink-800 dark:bg-ink-900"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          tone === 'warning' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400'
        }`}
      >
        <Icon size={19} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-bold text-ink-900 dark:text-white">{title}</p>
        <p className="mt-0.5 text-xs leading-snug text-ink-500 dark:text-ink-400">{desc}</p>
      </div>
    </Link>
  )
}
