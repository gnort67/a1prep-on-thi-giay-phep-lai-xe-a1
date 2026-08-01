import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X, RotateCcw, FileText, FileSpreadsheet, FileDown } from 'lucide-react'
import { QUESTIONS } from '../data/questions'
import { CATEGORY_MAP } from '../data/categories'
import { useProgress } from '../context/ProgressContext'
import { useToast } from '../context/ToastContext'
import { shuffle, shuffleOptions } from '../utils/shuffle'
import QuestionCard from '../components/quiz/QuestionCard'
import { QuestionSkeleton } from '../components/ui/Skeleton'
import Button from '../components/ui/Button'
import ProgressRing from '../components/ui/ProgressRing'
import { exportQuestionListDocx } from '../utils/exportDocx'
import { exportQuestionListPdf } from '../utils/exportPdf'
import { exportCsv } from '../utils/exportCsv'

function buildQuestionSet(mode, cat, bookmarks, weakIds) {
  let base
  if (mode === 'category') base = QUESTIONS.filter((q) => q.cat === cat)
  else if (mode === 'critical') base = QUESTIONS.filter((q) => q.critical)
  else if (mode === 'wrong') base = QUESTIONS.filter((q) => weakIds.includes(q.id))
  else if (mode === 'bookmarks') base = QUESTIONS.filter((q) => bookmarks.includes(q.id))
  else base = QUESTIONS
  return shuffle(base).map((q) => shuffleOptions(q))
}

export default function PracticeSession() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const mode = params.get('mode') || 'all'
  const cat = params.get('cat')
  const { progress, stats, recordAnswer } = useProgress()
  const { toast } = useToast()

  const [loading, setLoading] = useState(true)
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [finished, setFinished] = useState(false)
  const [exporting, setExporting] = useState(null)

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => {
      const built = buildQuestionSet(mode, cat, progress.bookmarks, stats.weakQuestionIds)
      setQuestions(built)
      setAnswers(new Array(built.length).fill(null))
      setIndex(0)
      setFinished(false)
      setLoading(false)
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, 280)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, cat])

  const title = useMemo(() => {
    if (mode === 'category') return CATEGORY_MAP[cat]?.name || 'Ôn theo chủ đề'
    if (mode === 'critical') return 'Câu điểm liệt'
    if (mode === 'wrong') return 'Câu đang làm sai'
    if (mode === 'bookmarks') return 'Câu đã lưu'
    return 'Ôn ngẫu nhiên tất cả'
  }, [mode, cat])

  if (loading) {
    return (
      <div className="space-y-4 pb-4">
        <div className="h-6 w-40 animate-pulse rounded bg-ink-200 dark:bg-ink-800" />
        <QuestionSkeleton />
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
        <p className="text-sm font-semibold text-ink-600 dark:text-ink-300">Không có câu hỏi nào trong bộ này.</p>
        <Button variant="outline" onClick={() => navigate('/practice')}>
          Quay lại chọn bộ khác
        </Button>
      </div>
    )
  }

  const current = questions[index]
  const correctCount = answers.filter((a, i) => a === questions[i].answer).length
  const answeredCount = answers.filter((a) => a !== null).length

  function handleSelect(optionIndex) {
    if (answers[index] !== null) return // đã trả lời, khóa lựa chọn
    const isCorrect = optionIndex === current.answer
    setAnswers((prev) => {
      const next = [...prev]
      next[index] = optionIndex
      return next
    })
    recordAnswer(current.id, isCorrect)
  }

  function goNext() {
    if (index < questions.length - 1) setIndex(index + 1)
    else setFinished(true)
  }

  function goPrev() {
    if (index > 0) setIndex(index - 1)
  }

  function handleExit() {
    if (answeredCount > 0 && !finished) {
      if (!window.confirm('Thoát phiên ôn tập? Tiến độ hiện tại sẽ không được lưu lại.')) return
    }
    navigate('/practice')
  }

  async function handleExport(type) {
    setExporting(type)
    try {
      const wrongQuestions = questions.filter((q, i) => answers[i] !== null && answers[i] !== q.answer)
      const list = wrongQuestions.length > 0 ? wrongQuestions : questions
      const name = `A1Prep-${title}`
      if (type === 'docx') await exportQuestionListDocx({ title: name, questions: list })
      if (type === 'pdf') exportQuestionListPdf({ title: name, questions: list })
      if (type === 'csv')
        exportCsv(
          `${name}.csv`,
          [
            { key: 'question', label: 'Câu hỏi' },
            { key: 'answer', label: 'Đáp án đúng' },
            { key: 'note', label: 'Giải thích' }
          ],
          list.map((q) => ({ question: q.question, answer: q.options[q.answer], note: q.note || '' }))
        )
      toast({ type: 'success', title: 'Xuất file thành công', description: `${list.length} câu hỏi đã được xuất.` })
    } catch (err) {
      toast({ type: 'error', title: 'Xuất file thất bại', description: 'Vui lòng thử lại.' })
    } finally {
      setExporting(null)
    }
  }

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100)
    return (
      <div className="mx-auto max-w-md space-y-6 py-6 text-center">
        <ProgressRing value={correctCount} max={questions.length} size={120} strokeWidth={10} colorClass={pct >= 80 ? 'text-emerald-500' : 'text-brand-500'} label={`/${questions.length}`} />
        <div>
          <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">Hoàn thành: {title}</h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
            Bạn trả lời đúng {correctCount}/{questions.length} câu ({pct}%).
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5">
          <Button variant="outline" icon={FileText} loading={exporting === 'docx'} onClick={() => handleExport('docx')}>
            Xuất Word
          </Button>
          <Button variant="outline" icon={FileDown} loading={exporting === 'pdf'} onClick={() => handleExport('pdf')}>
            Xuất PDF
          </Button>
          <Button variant="outline" icon={FileSpreadsheet} loading={exporting === 'csv'} onClick={() => handleExport('csv')}>
            Xuất CSV
          </Button>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Button
            icon={RotateCcw}
            onClick={() => {
              setLoading(true)
              setTimeout(() => {
                const built = buildQuestionSet(mode, cat, progress.bookmarks, stats.weakQuestionIds)
                setQuestions(built)
                setAnswers(new Array(built.length).fill(null))
                setIndex(0)
                setFinished(false)
                setLoading(false)
              }, 250)
            }}
          >
            Ôn lại bộ này
          </Button>
          <Link to="/practice">
            <Button variant="outline" fullWidth>
              Chọn bộ khác
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-bold text-ink-900 dark:text-white">{title}</h1>
          <p className="text-xs text-ink-500 dark:text-ink-400">
            Đúng {correctCount}/{answeredCount} câu đã trả lời
          </p>
        </div>
        <button
          onClick={handleExit}
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"
          aria-label="Thoát phiên ôn tập"
        >
          <X size={18} />
        </button>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
        <div
          className="h-full rounded-full bg-brand-500 transition-all duration-300"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      <QuestionCard
        question={current}
        index={index}
        total={questions.length}
        selected={answers[index]}
        revealed={answers[index] !== null}
        onSelect={handleSelect}
        disabled={answers[index] !== null}
      />

      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" icon={ChevronLeft} onClick={goPrev} disabled={index === 0}>
          Trước
        </Button>
        <Button
          icon={ChevronRight}
          onClick={goNext}
          disabled={answers[index] === null}
        >
          {index === questions.length - 1 ? 'Hoàn thành' : 'Câu tiếp'}
        </Button>
      </div>
    </div>
  )
}
