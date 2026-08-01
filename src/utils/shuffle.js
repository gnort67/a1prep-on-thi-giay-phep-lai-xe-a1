export function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function sample(array, count) {
  return shuffle(array).slice(0, Math.min(count, array.length))
}

/** Xáo trộn thứ tự đáp án của một câu hỏi, trả về options mới + index đáp án đúng mới. */
export function shuffleOptions(question) {
  const indices = question.options.map((_, i) => i)
  const shuffled = shuffle(indices)
  const options = shuffled.map((i) => question.options[i])
  const answer = shuffled.indexOf(question.answer)
  return { ...question, options, answer }
}
