import { useNavigate } from 'react-router-dom'
import { GraduationCap, Clock, CircleCheck, TriangleAlert, ListChecks } from 'lucide-react'
import { EXAM_TOTAL_QUESTIONS, EXAM_PASS_SCORE, EXAM_CRITICAL_QUESTIONS } from '../data/examConfig'
import { useSettings } from '../context/SettingsContext'
import Button from '../components/ui/Button'

export default function Exam() {
  const navigate = useNavigate()
  const { settings } = useSettings()

  const rules = [
    { icon: ListChecks, text: `Đề gồm ${EXAM_TOTAL_QUESTIONS} câu hỏi trắc nghiệm, mỗi câu 1 điểm.` },
    { icon: TriangleAlert, text: `Trong đó có ${EXAM_CRITICAL_QUESTIONS} câu điểm liệt — trả lời sai câu này sẽ KHÔNG ĐẠT dù tổng điểm cao.` },
    { icon: CircleCheck, text: `Đạt yêu cầu khi trả lời đúng tối thiểu ${EXAM_PASS_SCORE}/${EXAM_TOTAL_QUESTIONS} câu và không sai câu điểm liệt.` },
    { icon: Clock, text: `Thời gian làm bài: ${settings.examDurationMin} phút (có thể chỉnh trong Cài đặt).` }
  ]

  return (
    <div className="mx-auto max-w-lg space-y-6 py-4 pb-4">
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
          <GraduationCap size={26} />
        </span>
        <h1 className="mt-3 text-xl font-extrabold text-ink-900 dark:text-white">Thi thử lý thuyết A1</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Mô phỏng sát với cấu trúc đề thi sát hạch thực tế.</p>
      </div>

      <div className="space-y-3 rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
        {rules.map((r, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300">
              <r.icon size={16} />
            </span>
            <p className="text-sm leading-relaxed text-ink-700 dark:text-ink-200">{r.text}</p>
          </div>
        ))}
      </div>

      <Button size="lg" fullWidth icon={GraduationCap} onClick={() => navigate('/exam/session')}>
        Bắt đầu thi thử
      </Button>
    </div>
  )
}
