import { useState } from 'react'
import { Link } from 'react-router-dom'
import { History as HistoryIcon, CircleCheck, CircleX, Trash2, ChevronRight } from 'lucide-react'
import { useProgress } from '../context/ProgressContext'
import { useToast } from '../context/ToastContext'
import { ConfirmDialog } from '../components/ui/Modal'
import Button from '../components/ui/Button'
import { cn } from '../utils/cn'

export default function History() {
  const { progress, deleteExamResult } = useProgress()
  const { toast } = useToast()
  const [pendingDelete, setPendingDelete] = useState(null)

  const history = progress.examHistory

  function confirmDelete() {
    deleteExamResult(pendingDelete)
    setPendingDelete(null)
    toast({ type: 'success', title: 'Đã xóa kết quả thi thử' })
  }

  return (
    <div className="space-y-5 pb-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">Lịch sử thi thử</h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{history.length} lượt thi đã lưu trên thiết bị này.</p>
        </div>
        <HistoryIcon size={22} className="text-brand-500" />
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-ink-300 py-16 text-center dark:border-ink-700">
          <HistoryIcon size={30} className="text-ink-300 dark:text-ink-600" />
          <p className="text-sm font-semibold text-ink-600 dark:text-ink-300">Chưa có lượt thi thử nào</p>
          <Link to="/exam">
            <Button variant="outline" size="sm">
              Thi thử ngay
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-2.5">
          {history.map((exam) => (
            <div
              key={exam.id}
              className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white p-4 dark:border-ink-800 dark:bg-ink-900"
            >
              <span
                className={cn(
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                  exam.passed
                    ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'
                )}
              >
                {exam.passed ? <CircleCheck size={19} /> : <CircleX size={19} />}
              </span>
              <Link to={`/exam/result/${exam.id}`} className="focus-ring min-w-0 flex-1 rounded-lg">
                <p className="text-sm font-bold text-ink-900 dark:text-white">
                  {exam.correctCount}/{exam.total} câu — {exam.passed ? 'Đạt' : 'Không đạt'}
                </p>
                <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-400">{new Date(exam.date).toLocaleString('vi-VN')}</p>
              </Link>
              <Link
                to={`/exam/result/${exam.id}`}
                className="focus-ring hidden shrink-0 rounded-lg p-1.5 text-ink-300 hover:bg-ink-100 sm:block dark:hover:bg-ink-800"
              >
                <ChevronRight size={18} />
              </Link>
              <button
                onClick={() => setPendingDelete(exam.id)}
                className="focus-ring shrink-0 rounded-lg p-1.5 text-ink-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-900/20"
                aria-label="Xóa kết quả"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        title="Xóa kết quả thi thử?"
        description="Hành động này không thể hoàn tác."
        confirmLabel="Xóa"
        danger
      />
    </div>
  )
}
