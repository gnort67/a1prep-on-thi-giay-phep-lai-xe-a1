import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const ProgressContext = createContext(null)

const DEFAULT_PROGRESS = {
  bookmarks: [], // array of question id
  wrongStats: {}, // { [questionId]: { wrongCount, correctCount, lastResult } }
  examHistory: [] // { id, date, correctCount, total, passed, failReason, durationSec, wrongIds }
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useLocalStorage('a1prep:progress', DEFAULT_PROGRESS)

  // ---- Bookmarks: cập nhật đúng 1 phần tử, không ghi đè toàn bộ mảng gốc ----
  const toggleBookmark = useCallback(
    (questionId) => {
      setProgress((prev) => {
        const exists = prev.bookmarks.includes(questionId)
        return {
          ...prev,
          bookmarks: exists
            ? prev.bookmarks.filter((id) => id !== questionId)
            : [...prev.bookmarks, questionId]
        }
      })
    },
    [setProgress]
  )

  const isBookmarked = useCallback((questionId) => progress.bookmarks.includes(questionId), [progress.bookmarks])

  // ---- Wrong-answer tracking: chỉ cập nhật field của câu hỏi liên quan ----
  const recordAnswer = useCallback(
    (questionId, isCorrect) => {
      setProgress((prev) => {
        const current = prev.wrongStats[questionId] || { wrongCount: 0, correctCount: 0, lastResult: null }
        return {
          ...prev,
          wrongStats: {
            ...prev.wrongStats,
            [questionId]: {
              wrongCount: current.wrongCount + (isCorrect ? 0 : 1),
              correctCount: current.correctCount + (isCorrect ? 1 : 0),
              lastResult: isCorrect ? 'correct' : 'wrong'
            }
          }
        }
      })
    },
    [setProgress]
  )

  const clearWrongStat = useCallback(
    (questionId) => {
      setProgress((prev) => {
        const next = { ...prev.wrongStats }
        delete next[questionId]
        return { ...prev, wrongStats: next }
      })
    },
    [setProgress]
  )

  // ---- Exam history: create/delete từng bản ghi, không reload toàn bộ ----
  const addExamResult = useCallback(
    (result) => {
      setProgress((prev) => ({
        ...prev,
        examHistory: [{ ...result, id: result.id ?? `exam_${Date.now()}` }, ...prev.examHistory].slice(0, 100)
      }))
    },
    [setProgress]
  )

  const deleteExamResult = useCallback(
    (examId) => {
      setProgress((prev) => ({
        ...prev,
        examHistory: prev.examHistory.filter((e) => e.id !== examId)
      }))
    },
    [setProgress]
  )

  const clearAllProgress = useCallback(() => setProgress(DEFAULT_PROGRESS), [setProgress])

  const stats = useMemo(() => {
    const wrongEntries = Object.entries(progress.wrongStats)
    const totalAnswered = wrongEntries.reduce((sum, [, v]) => sum + v.wrongCount + v.correctCount, 0)
    const totalCorrect = wrongEntries.reduce((sum, [, v]) => sum + v.correctCount, 0)
    const weakQuestionIds = wrongEntries
      .filter(([, v]) => v.wrongCount > 0 && v.lastResult === 'wrong')
      .map(([id]) => id)
    const examsTaken = progress.examHistory.length
    const examsPassed = progress.examHistory.filter((e) => e.passed).length
    const bestScore = progress.examHistory.reduce((max, e) => Math.max(max, e.correctCount), 0)
    return {
      totalAnswered,
      totalCorrect,
      accuracy: totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
      weakQuestionIds,
      examsTaken,
      examsPassed,
      bestScore
    }
  }, [progress.wrongStats, progress.examHistory])

  const value = useMemo(
    () => ({
      progress,
      stats,
      toggleBookmark,
      isBookmarked,
      recordAnswer,
      clearWrongStat,
      addExamResult,
      deleteExamResult,
      clearAllProgress
    }),
    [progress, stats, toggleBookmark, isBookmarked, recordAnswer, clearWrongStat, addExamResult, deleteExamResult, clearAllProgress]
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress phải được dùng bên trong ProgressProvider')
  return ctx
}
