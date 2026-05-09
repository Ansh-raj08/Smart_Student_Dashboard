function escapeCsvValue(value) {
  const text = String(value ?? '')

  if (/[",\n]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`
  }

  return text
}

export function studentsToCsv(students = []) {
  const headers = [
    'Name',
    'Roll Number',
    'Class/Section',
    'Subject',
    'Score',
    'Result',
    'Grade',
    'Created At',
    'Updated At',
  ]

  const rows = students.map((student) =>
    [
      student.name,
      student.rollNumber,
      student.classSection,
      student.subject,
      student.score,
      student.result,
      student.grade,
      student.createdAt,
      student.updatedAt,
    ]
      .map(escapeCsvValue)
      .join(','),
  )

  return [headers.join(','), ...rows].join('\n')
}

export function downloadCsv(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const objectUrl = window.URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = objectUrl
  link.download = filename
  link.style.display = 'none'

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  window.URL.revokeObjectURL(objectUrl)
}