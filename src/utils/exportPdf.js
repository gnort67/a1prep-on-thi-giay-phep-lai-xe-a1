function optionLabel(i) {
  return String.fromCharCode(65 + i)
}

function buildBaseHtml(title, bodyHtml) {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<title>${title}</title>
<style>
  @page { size: A4; margin: 16mm 14mm; }
  * { box-sizing: border-box; }
  body {
    font-family: 'Be Vietnam Pro', Arial, sans-serif;
    color: #0f172a;
    font-size: 12.5px;
    line-height: 1.5;
    margin: 0;
    padding: 0;
  }
  h1 { font-size: 20px; margin: 0 0 4px; }
  .meta { color: #475569; font-size: 12px; margin-bottom: 14px; }
  .meta span { margin-right: 16px; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; vertical-align: top; }
  th { background: #0f172a; color: #fff; font-size: 11.5px; }
  .ok { color: #15803d; font-weight: 600; }
  .bad { color: #b91c1c; font-weight: 600; }
  .q-block { margin-bottom: 14px; page-break-inside: avoid; }
  .q-title { font-weight: 700; margin-bottom: 4px; }
  .opt { margin-left: 14px; margin-bottom: 2px; }
  .opt.correct { color: #15803d; font-weight: 700; }
  .note { margin-left: 14px; margin-top: 4px; color: #475569; font-style: italic; font-size: 11.5px; }
  .badge { display:inline-block; font-size: 10.5px; background:#fef3c7; color:#92400e; border-radius: 4px; padding: 1px 6px; margin-left: 6px; }
  .footer { margin-top: 24px; font-size: 10.5px; color: #94a3b8; text-align: center; }
</style>
</head>
<body>${bodyHtml}
<div class="footer">Tạo bởi A1Prep · onthi-a1.app</div>
</body>
</html>`
}

function printHtml(html) {
  const win = window.open('', '_blank', 'width=900,height=1000')
  if (!win) {
    alert('Trình duyệt đã chặn cửa sổ in. Vui lòng cho phép pop-up để xuất PDF.')
    return
  }
  win.document.open()
  win.document.write(html)
  win.document.close()
  win.onload = () => {
    win.focus()
    win.print()
  }
}

export function exportExamResultPdf({ title, meta, questions, userAnswers }) {
  const rows = questions
    .map((question, idx) => {
      const chosen = userAnswers[idx]
      const isCorrect = chosen === question.answer
      const chosenText = chosen === null || chosen === undefined ? 'Chưa trả lời' : `${optionLabel(chosen)}. ${question.options[chosen]}`
      const correctText = `${optionLabel(question.answer)}. ${question.options[question.answer]}`
      return `<tr>
        <td>${idx + 1}</td>
        <td>${escapeHtml(question.question)}</td>
        <td class="${isCorrect ? 'ok' : 'bad'}">${escapeHtml(chosenText)}</td>
        <td>${escapeHtml(correctText)}</td>
        <td class="${isCorrect ? 'ok' : 'bad'}">${isCorrect ? 'Đúng' : 'Sai'}</td>
      </tr>`
    })
    .join('')

  const body = `
    <h1>${escapeHtml(title)}</h1>
    <div class="meta">${meta.map((m) => `<span>${escapeHtml(m)}</span>`).join('')}</div>
    <table>
      <thead><tr><th>#</th><th>Câu hỏi</th><th>Đáp án của bạn</th><th>Đáp án đúng</th><th>Kết quả</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`

  printHtml(buildBaseHtml(title, body))
}

export function exportQuestionListPdf({ title, questions, includeAnswers = true }) {
  const blocks = questions
    .map((question, idx) => {
      const opts = question.options
        .map((opt, i) => `<div class="opt ${includeAnswers && i === question.answer ? 'correct' : ''}">${optionLabel(i)}. ${escapeHtml(opt)}</div>`)
        .join('')
      const note = includeAnswers && question.note ? `<div class="note">Giải thích: ${escapeHtml(question.note)}</div>` : ''
      const badge = question.critical ? '<span class="badge">Điểm liệt</span>' : ''
      return `<div class="q-block">
        <div class="q-title">Câu ${idx + 1}: ${escapeHtml(question.question)}${badge}</div>
        ${opts}
        ${note}
      </div>`
    })
    .join('')

  const body = `
    <h1>${escapeHtml(title)}</h1>
    <div class="meta"><span>Tổng số câu: ${questions.length}</span></div>
    ${blocks}`

  printHtml(buildBaseHtml(title, body))
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
