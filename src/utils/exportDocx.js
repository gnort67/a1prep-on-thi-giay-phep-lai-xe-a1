import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, ShadingType } from 'docx'
import { downloadBlob } from './exportCsv'

const FONT = 'Arial' // Font hệ thống hỗ trợ tốt Unicode tiếng Việt, tránh lỗi font khi mở trên Word

function optionLabel(i) {
  return String.fromCharCode(65 + i) // A, B, C, D
}

/**
 * Xuất kết quả bài thi thử ra file .docx, bao gồm điểm số và bảng đối chiếu đáp án.
 */
export async function exportExamResultDocx({ title, meta, questions, userAnswers }) {
  const metaParagraphs = meta.map(
    (line) =>
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: line, font: FONT, size: 22 })]
      })
  )

  const rows = [
    new TableRow({
      tableHeader: true,
      children: ['#', 'Câu hỏi', 'Đáp án của bạn', 'Đáp án đúng', 'Kết quả'].map(
        (text) =>
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: '1E293B' },
            children: [new Paragraph({ children: [new TextRun({ text, bold: true, color: 'FFFFFF', font: FONT, size: 20 })] })]
          })
      )
    }),
    ...questions.map((question, idx) => {
      const chosen = userAnswers[idx]
      const isCorrect = chosen === question.answer
      const chosenText = chosen === null || chosen === undefined ? 'Chưa trả lời' : `${optionLabel(chosen)}. ${question.options[chosen]}`
      const correctText = `${optionLabel(question.answer)}. ${question.options[question.answer]}`
      return new TableRow({
        children: [
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: String(idx + 1), font: FONT, size: 20 })] })] }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: question.question, font: FONT, size: 20 })] })] }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: chosenText, font: FONT, size: 20, color: isCorrect ? '15803D' : 'B91C1C' })] })] }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: correctText, font: FONT, size: 20 })] })] }),
          new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: isCorrect ? 'Đúng' : 'Sai', bold: true, font: FONT, size: 20, color: isCorrect ? '15803D' : 'B91C1C' })] })] })
        ]
      })
    })
  ]

  const doc = new Document({
    styles: {
      default: {
        document: { run: { font: FONT, size: 22 } }
      }
    },
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun({ text: title, bold: true, font: FONT, size: 32 })]
          }),
          ...metaParagraphs,
          new Paragraph({ text: '', spacing: { after: 120 } }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows
          })
        ]
      }
    ]
  })

  const blob = await Packer.toBlob(doc)
  downloadBlob(blob, `${title.replace(/\s+/g, '-')}.docx`)
}

/** Xuất danh sách câu hỏi (ví dụ câu đã lưu / câu sai) ra .docx dạng đề ôn tập kèm đáp án. */
export async function exportQuestionListDocx({ title, questions, includeAnswers = true }) {
  const children = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun({ text: title, bold: true, font: FONT, size: 32 })]
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [new TextRun({ text: `Tổng số câu: ${questions.length}`, italics: true, font: FONT, size: 20 })]
    })
  ]

  questions.forEach((question, idx) => {
    children.push(
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [
          new TextRun({ text: `Câu ${idx + 1}${question.critical ? ' (điểm liệt)' : ''}: `, bold: true, font: FONT, size: 22 }),
          new TextRun({ text: question.question, font: FONT, size: 22 })
        ]
      })
    )
    question.options.forEach((opt, i) => {
      const isAns = includeAnswers && i === question.answer
      children.push(
        new Paragraph({
          indent: { left: 320 },
          spacing: { after: 20 },
          children: [
            new TextRun({
              text: `${optionLabel(i)}. ${opt}`,
              font: FONT,
              size: 21,
              bold: isAns,
              color: isAns ? '15803D' : undefined
            })
          ]
        })
      )
    })
    if (includeAnswers && question.note) {
      children.push(
        new Paragraph({
          indent: { left: 320 },
          spacing: { after: 40 },
          children: [new TextRun({ text: `Giải thích: ${question.note}`, italics: true, font: FONT, size: 20, color: '475569' })]
        })
      )
    }
  })

  const doc = new Document({
    styles: { default: { document: { run: { font: FONT, size: 22 } } } },
    sections: [{ properties: {}, children }]
  })

  const blob = await Packer.toBlob(doc)
  downloadBlob(blob, `${title.replace(/\s+/g, '-')}.docx`)
}
