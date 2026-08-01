import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { CircleCheck, CircleX, FileText, FileDown, FileSpreadsheet, RotateCcw, TriangleAlert } from 'lucide-react'
import { useProgress } from '../context/ProgressContext'
import { useToast } from '../context/ToastContext'
import { EXAM_PASS_SCORE } from '../data/examConfig'
import QuestionCard from '../components/quiz/QuestionCard'
import Button from '../components/ui/Button'
import ProgressRing from '../components/ui/ProgressRing'
import { exportExamResultDocx } from '../utils/exportDocx'
import { exportExamResultPdf } from '../utils/exportPdf'
import { exportCsv } from '../utils/exportCsv'

function formatDuration(sec) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m} phút ${s} giây`
}

export default function ExamResult() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { progress } = useProgress()
  const { toast } = useToast()
  const [exporting, setExporting] = useState(null)

  const exam = progress.examHistory.find((e) => e.id === id)

  if (!exam) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <p className="text-sm font-semibold text-ink-600 dark:text-ink-300">Không tìm thấy kết quả bài thi này.</p>
        <Link to="/exam">
          <Button variant="outline">Thi thử mới</Button>
        </Link>
      </div>
    )
  }

  async function handleExport(type) {
    setExporting(type)
    try {
      const meta = [
        `Ngày thi: ${new Date(exam.date).toLocaleString('vi-VN')}`,
        `Điểm: ${exam.correctCount}/${exam.total}`,
        `Kết quả: ${exam.passed ? 'Đạt' : 'Không đạt'}`,
        `Thời gian làm bài: ${formatDuration(exam.durationSec)}`
      ]
      const title = `Ket-qua-thi-thu-A1-${new Date(exam.date).toLocaleDateString('vi-VN').replace(/\//g, '-')}`
      if (type === 'docx') await exportExamResultDocx({ title, meta, questions: exam.questions, userAnswers: exam.userAnswers })
      if (type === 'pdf') exportExamResultPdf({ title, meta, questions: exam.questions, userAnswers: exam.userAnswers })
      if (type === 'csv')
        exportCsv(
          `${title}.csv`,
          [
            { key: 'question', label: 'Câu hỏi' },
            { key: 'chosen', label: 'Đáp án của bạn' },
            { key: 'correct', label: 'Đáp án đúng' },
            { key: 'result', label: 'Kết quả' }
          ],
          exam.questions.map((q, i) => {
            const chosen = exam.userAnswers[i]
            const isCorrect = chosen === q.answer
            return {
              question: q.question,
              chosen: chosen === null || chosen === undefined ? 'Chưa trả lời' : q.options[chosen],
              correct: q.options[q.answer],
              result: isCorrect ? 'Đúng' : 'Sai'
            }
          })
        )
      toast({ type: 'success', title: 'Xuất file thành công' })
    } catch {
      toast({ type: 'error', title: 'Xuất file thất bại', description: 'Vui lòng thử lại.' })
    } finally {
      setExporting(null)
    }
  }

  return (
    <div className="space-y-6 pb-4">
      <div
        className={`rounded-2xl border p-6 text-center ${
          exam.passed
            ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-800/50 dark:bg-emerald-900/20'
            : 'border-rose-200 bg-rose-50 dark:border-rose-800/50 dark:bg-rose-900/20'
        }`}
      >
        <ProgressRing
          value={exam.correctCount}
          max={exam.total}
          size={110}
          strokeWidth={9}
          colorClass={exam.passed ? 'text-emerald-500' : 'text-rose-500'}
          label={`/${exam.total}`}
        />
        <div className="mt-3 flex items-center justify-center gap-2">
          {exam.passed ? <CircleCheck className="text-emerald-600" size={20} /> : <CircleX className="text-rose-600" size={20} />}
          <p className={`text-lg font-extrabold ${exam.passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
            {exam.passed ? 'ĐẠT' : 'KHÔNG ĐẠT'}
          </p>
        </div>
        {exam.criticalFailed && (
          <p className="mx-auto mt-2 flex max-w-xs items-center justify-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
            <TriangleAlert size={14} /> Bạn đã trả lời sai câu điểm liệt
          </p>
        )}
        {!exam.passed && !exam.criticalFailed && (
          <p className="mt-2 text-xs text-rose-700 dark:text-rose-300">
            Cần đúng tối thiểu {EXAM_PASS_SCORE}/{exam.total} câu để đạt yêu cầu.
          </p>
        )}
        <p className="mt-3 text-xs text-ink-500 dark:text-ink-400">
          {new Date(exam.date).toLocaleString('vi-VN')} · Thời gian làm bài: {formatDuration(exam.durationSec)}
          {exam.autoSubmitted && ' · Tự động nộp bài do hết giờ'}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2.5">
        <Button variant="outline" size="sm" icon={FileText} loading={exporting === 'docx'} onClick={() => handleExport('docx')}>
          Word
        </Button>
        <Button variant="outline" size="sm" icon={FileDown} loading={exporting === 'pdf'} onClick={() => handleExport('pdf')}>
          PDF
        </Button>
        <Button variant="outline" size="sm" icon={FileSpreadsheet} loading={exporting === 'csv'} onClick={() => handleExport('csv')}>
          CSV
        </Button>
        <Button size="sm" icon={RotateCcw} onClick={() => navigate('/exam/session')}>
          Thi lại
        </Button>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">Xem lại chi tiết</h2>
        {exam.questions.map((q, i) => (
          <QuestionCard
            key={q.id + i}
            question={q}
            index={i}
            total={exam.questions.length}
            selected={exam.userAnswers[i]}
            revealed
            disabled
            showBookmark
          />
        ))}
      </div>
    </div>
  )
}
