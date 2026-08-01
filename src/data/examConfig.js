import { QUESTIONS } from './questions'
import { shuffle, shuffleOptions } from '../utils/shuffle'

export const EXAM_TOTAL_QUESTIONS = 25
export const EXAM_CRITICAL_QUESTIONS = 1
export const EXAM_PASS_SCORE = 21 // đúng tối thiểu 21/25 câu, hạng A1

export function buildMockExam() {
  const critical = QUESTIONS.filter((q) => q.critical)
  const normal = QUESTIONS.filter((q) => !q.critical)

  const chosenCritical = shuffle(critical).slice(0, EXAM_CRITICAL_QUESTIONS)
  const chosenNormal = shuffle(normal).slice(0, EXAM_TOTAL_QUESTIONS - chosenCritical.length)

  return shuffle([...chosenCritical, ...chosenNormal]).map((q) => shuffleOptions(q))
}
