import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, X } from 'lucide-react'
import { buildMockExam, EXAM_PASS_SCORE } from '../data/examConfig'
import { useSettings } from '../context/SettingsContext'
import { useProgress } from '../context/ProgressContext'
import { useToast } from '../context/ToastContext'
import QuestionCard from '../components/quiz/QuestionCard'
import ExamProgressBar from '../components/quiz/ExamProgressBar'
import Timer from '../components/quiz/Timer'
import Button from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/Modal'
import { QuestionSkeleton } from '../components/ui/Skeleton'

export default function ExamSession() {
  const navigate = useNavigate()
  const { settings } = useSettings()
  const { addExamResult, recordAnswer } = useProgress()
  const { toast } = useToast()

  const [loading, setLoading] = useState(true)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [index, setIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(settings.examDurationMin * 60)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [exitOpen, setExitOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      const exam = buildMockExam()
      setQuestions(exam)
      setAnswers(new Array(exam.length).fill(null))
      setSecondsLeft(settings.examDurationMin * 60)
      setLoading(false)
    }, 350)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleSelect(optionIndex) {
    setAnswers((prev) => {
      const next = [...prev]
      next[index] = optionIndex
      return next
    })
  }

  function submitExam(auto = false) {
    setSubmitting(true)
    const correctCount = answers.filter((a, i) => a === questions[i].answer).length
    const criticalQuestions = questions.filter((q) => q.critical)
    const criticalFailed = criticalQuestions.some((q) => {
      const idx = questions.indexOf(q)
      return answers[idx] !== q.answer
    })
    const passed = correctCount >= EXAM_PASS_SCORE && !criticalFailed

    questions.forEach((q, i) => recordAnswer(q.id, answers[i] === q.answer))

    const durationSec = settings.examDurationMin * 60 - secondsLeft
    const id = `exam_${Date.now()}`
    addExamResult({
      id,
      date: new Date().toISOString(),
      total: questions.length,
      correctCount,
      passed,
      criticalFailed,
      durationSec,
      autoSubmitted: auto,
      questions: questions.map((q) => ({ id: q.id, question: q.question, options: q.options, answer: q.answer, note: q.note, critical: q.critical, cat: q.cat })),
      userAnswers: answers
    })

    toast({
      type: passed ? 'success' : 'error',
      title: passed ? 'Chúc mừng, bạn đã đạt!' : 'Chưa đạt yêu cầu',
      description: auto ? 'Đã hết giờ làm bài, hệ thống tự động nộp bài.' : undefined
    })

    navigate(`/exam/result/${id}`, { replace: true })
  }

  if (loading) {
    return (
      <div className="space-y-4 pb-4">
        <div className="h-10 w-full animate-pulse rounded-xl bg-ink-200 dark:bg-ink-800" />
        <QuestionSkeleton />
      </div>
    )
  }

  const current = questions[index]
  const answeredCount = answers.filter((a) => a !== null).length

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setExitOpen(true)}
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"
          aria-label="Thoát bài thi"
        >
          <X size={18} />
        </button>
        <p className="text-sm font-bold text-ink-800 dark:text-ink-100">
          Đã làm {answeredCount}/{questions.length}
        </p>
        <Timer secondsLeft={secondsLeft} setSecondsLeft={setSecondsLeft} running={!loading} onExpire={() => submitExam(true)} />
      </div>

      <ExamProgressBar total={questions.length} currentIndex={index} answers={answers} onJump={setIndex} questions={questions} />

      <QuestionCard
        question={current}
        index={index}
        total={questions.length}
        selected={answers[index]}
        revealed={false}
        onSelect={handleSelect}
        showBookmark={false}
      />

      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>
          Câu trước
        </Button>
        {index < questions.length - 1 ? (
          <Button onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}>Câu tiếp</Button>
        ) : (
          <Button icon={Send} onClick={() => setConfirmOpen(true)}>
            Nộp bài
          </Button>
        )}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => submitExam(false)}
        title="Nộp bài thi thử?"
        description={
          answeredCount < questions.length
            ? `Bạn còn ${questions.length - answeredCount} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài không?`
            : 'Bạn đã hoàn thành tất cả các câu hỏi. Nộp bài ngay?'
        }
        confirmLabel="Nộp bài"
        loading={submitting}
      />

      <ConfirmDialog
        open={exitOpen}
        onClose={() => setExitOpen(false)}
        onConfirm={() => navigate('/exam')}
        title="Thoát bài thi?"
        description="Toàn bộ tiến độ bài thi hiện tại sẽ bị hủy và không được lưu lại."
        confirmLabel="Thoát"
        danger
      />
    </div>
  )
}
