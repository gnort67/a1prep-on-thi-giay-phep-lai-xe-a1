import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, FileText, FileDown, Play, Trash2 } from 'lucide-react'
import { QUESTIONS } from '../data/questions'
import { useProgress } from '../context/ProgressContext'
import { useToast } from '../context/ToastContext'
import { CATEGORY_MAP } from '../data/categories'
import Button from '../components/ui/Button'
import { exportQuestionListDocx } from '../utils/exportDocx'
import { exportQuestionListPdf } from '../utils/exportPdf'

export default function Bookmarks() {
  const { progress, toggleBookmark } = useProgress()
  const { toast } = useToast()
  const [exporting, setExporting] = useState(null)

  const savedQuestions = QUESTIONS.filter((q) => progress.bookmarks.includes(q.id))

  async function handleExport(type) {
    setExporting(type)
    try {
      if (type === 'docx') await exportQuestionListDocx({ title: 'Cau-hoi-da-luu-A1Prep', questions: savedQuestions })
      if (type === 'pdf') exportQuestionListPdf({ title: 'Cau-hoi-da-luu-A1Prep', questions: savedQuestions })
      toast({ type: 'success', title: 'Xuất file thành công' })
    } catch {
      toast({ type: 'error', title: 'Xuất file thất bại' })
    } finally {
      setExporting(null)
    }
  }

  return (
    <div className="space-y-5 pb-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">Câu hỏi đã lưu</h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{savedQuestions.length} câu hỏi bạn đã đánh dấu để ôn lại.</p>
        </div>
        <Bookmark size={22} className="text-amber-500" />
      </div>

      {savedQuestions.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="flex flex-wrap gap-2.5">
            <Link to="/practice/session?mode=bookmarks">
              <Button icon={Play} size="sm">
                Ôn tập ngay
              </Button>
            </Link>
            <Button variant="outline" size="sm" icon={FileText} loading={exporting === 'docx'} onClick={() => handleExport('docx')}>
              Xuất Word
            </Button>
            <Button variant="outline" size="sm" icon={FileDown} loading={exporting === 'pdf'} onClick={() => handleExport('pdf')}>
              Xuất PDF
            </Button>
          </div>

          <div className="space-y-2.5">
            {savedQuestions.map((q) => (
              <div key={q.id} className="flex items-start gap-3 rounded-xl border border-ink-200 bg-white p-4 dark:border-ink-800 dark:bg-ink-900">
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-bold text-brand-600 dark:text-brand-400">{CATEGORY_MAP[q.cat]?.short}</span>
                  <p className="mt-0.5 text-sm font-medium leading-snug text-ink-800 dark:text-ink-100">{q.question}</p>
                </div>
                <button
                  onClick={() => toggleBookmark(q.id)}
                  className="focus-ring shrink-0 rounded-lg p-1.5 text-ink-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-900/20"
                  aria-label="Bỏ lưu câu hỏi"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-ink-300 py-16 text-center dark:border-ink-700">
      <Bookmark size={30} className="text-ink-300 dark:text-ink-600" />
      <p className="text-sm font-semibold text-ink-600 dark:text-ink-300">Bạn chưa lưu câu hỏi nào</p>
      <p className="max-w-xs text-xs text-ink-400 dark:text-ink-500">
        Nhấn biểu tượng ngôi sao trên mỗi câu hỏi trong lúc ôn tập để lưu lại và xem ở đây.
      </p>
      <Link to="/practice">
        <Button variant="outline" size="sm">
          Bắt đầu ôn tập
        </Button>
      </Link>
    </div>
  )
}
