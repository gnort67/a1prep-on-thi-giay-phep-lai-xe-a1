function escapeCsvField(value) {
  const str = String(value ?? '')
  if (/[",\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

/**
 * Xuất mảng object thành file CSV, có BOM UTF-8 để Excel hiển thị đúng
 * tiếng Việt có dấu, tránh lỗi font/mã hóa.
 */
export function exportCsv(filename, headers, rows) {
  const headerLine = headers.map((h) => escapeCsvField(h.label)).join(',')
  const lines = rows.map((row) => headers.map((h) => escapeCsvField(row[h.key])).join(','))
  const csvContent = [headerLine, ...lines].join('\r\n')
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' })
  downloadBlob(blob, filename)
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
