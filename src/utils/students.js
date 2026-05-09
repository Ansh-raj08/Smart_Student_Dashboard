import { v4 as uuidv4 } from 'uuid'

export const CLASS_OPTIONS = [
  'BCA 1A',
  'BCA 1B',
  'BCA 2A',
  'BCA 2B',
  'BCA 3A',
  'BCom 1A',
  'BCom 2A',
  'BBA 2A',
  'BBA 3B',
  'BSc 1A',
  'BSc 2B',
  'BSc 3C',
]

export const SUBJECT_OPTIONS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Computer Science',
  'Database Systems',
  'English',
  'Statistics',
  'Accounting',
  'Marketing',
  'Economics',
  'Biology',
  'History',
]

export function normalizeValue(value = '') {
  return String(value).trim().toLowerCase()
}

export const LEGACY_DEMO_STUDENT_ROLL_NUMBERS = [
  'CS101',
  'BC201',
  'SC305',
  'BA214',
  'EN118',
  'CN109',
  'PH412',
  'ST330',
  'FI207',
  'DB510',
  'HI612',
  'BI441',
]

export function normalizeStudentInput(payload) {
  return {
    name: String(payload.name ?? '').trim(),
    rollNumber: String(payload.rollNumber ?? '').trim().toUpperCase(),
    classSection: String(payload.classSection ?? '').trim(),
    subject: String(payload.subject ?? '').trim(),
    score: Number(payload.score),
  }
}

export function isValidScore(score) {
  return Number.isFinite(score) && score >= 0 && score <= 100
}

export function calculateResult(score) {
  if (score < 33) {
    return 'FAIL'
  }

  if (score > 80) {
    return 'PASS + EXCELLENT'
  }

  return 'PASS'
}

export function calculateGrade(score) {
  if (score >= 90) return 'A+'
  if (score >= 80) return 'A'
  if (score >= 60) return 'B'
  if (score >= 33) return 'C'
  return 'F'
}

export function getPerformanceLabel(score) {
  if (score >= 90) return 'Outstanding'
  if (score > 80) return 'Excellent'
  if (score >= 60) return 'Strong'
  if (score >= 33) return 'Improving'
  return 'Needs Support'
}

export function getPerformanceRemark(score) {
  if (score < 33) {
    return 'Needs urgent revision.'
  }

  if (score <= 59) {
    return 'Keep practising regularly.'
  }

  if (score <= 80) {
    return 'Good consistency.'
  }

  return 'Strong subject mastery.'
}

export function formatDateTime(value) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export function formatDateOnly(value) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
  }).format(new Date(value))
}

export function getInitials(name = '') {
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function truncateText(value = '', limit = 14) {
  const text = String(value)
  if (text.length <= limit) {
    return text
  }

  return `${text.slice(0, limit - 1)}…`
}

export function createStudent(payload) {
  const normalized = normalizeStudentInput(payload)
  const now = new Date().toISOString()

  return {
    id: uuidv4(),
    ...normalized,
    createdAt: payload.createdAt ?? now,
    updatedAt: payload.updatedAt ?? now,
  }
}

export function enrichStudent(student) {
  const score = Number(student.score) || 0

  return {
    ...student,
    score,
    result: calculateResult(score),
    grade: calculateGrade(score),
    performanceLabel: getPerformanceLabel(score),
    remark: getPerformanceRemark(score),
    progress: Math.max(0, Math.min(100, score)),
    isPass: score >= 33,
    isFail: score < 33,
    isExcellent: score > 80,
  }
}

export function seedStudents() {
  return []
}

export function seedUsers() {
  return [
    {
      id: uuidv4(),
      name: 'Demo Admin',
      email: 'admin@smartstudent.dev',
      password: 'Student@123',
      createdAt: new Date().toISOString(),
    },
  ]
}

function groupBy(items, key) {
  return items.reduce((accumulator, item) => {
    const groupKey = item[key] || 'Unknown'
    if (!accumulator[groupKey]) {
      accumulator[groupKey] = []
    }

    accumulator[groupKey].push(item)
    return accumulator
  }, {})
}

function roundScore(value) {
  return Number(Number(value).toFixed(1))
}

export function buildStudentInsights(students = []) {
  const enrichedStudents = students.map(enrichStudent)
  const totalStudents = enrichedStudents.length
  const totalPassed = enrichedStudents.filter((student) => student.isPass).length
  const totalFailed = enrichedStudents.filter((student) => student.isFail).length
  const totalExcellent = enrichedStudents.filter((student) => student.isExcellent).length
  const scoreSum = enrichedStudents.reduce((sum, student) => sum + student.score, 0)
  const averageScore = totalStudents ? roundScore(scoreSum / totalStudents) : 0
  const passRate = totalStudents ? roundScore((totalPassed / totalStudents) * 100) : 0
  const excellentRate = totalStudents ? roundScore((totalExcellent / totalStudents) * 100) : 0
  const topPerformers = [...enrichedStudents].sort((left, right) => right.score - left.score).slice(0, 5)
  const recentStudents = [...enrichedStudents]
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
    .slice(0, 6)

  const scoreDistribution = [
    { label: '0-32', value: enrichedStudents.filter((student) => student.score < 33).length },
    { label: '33-49', value: enrichedStudents.filter((student) => student.score >= 33 && student.score <= 49).length },
    { label: '50-69', value: enrichedStudents.filter((student) => student.score >= 50 && student.score <= 69).length },
    { label: '70-89', value: enrichedStudents.filter((student) => student.score >= 70 && student.score <= 89).length },
    { label: '90-100', value: enrichedStudents.filter((student) => student.score >= 90).length },
  ]

  const passFailChart = [
    { name: 'Passed', value: totalPassed },
    { name: 'Failed', value: totalFailed },
  ]

  const excellentChart = enrichedStudents
    .filter((student) => student.isExcellent)
    .slice(0, 8)
    .map((student) => ({
      name: truncateText(student.name, 12),
      score: student.score,
    }))

  const classPerformance = Object.values(groupBy(enrichedStudents, 'classSection'))
    .map((group) => ({
      classSection: group[0].classSection,
      averageScore: roundScore(group.reduce((sum, student) => sum + student.score, 0) / group.length),
      count: group.length,
    }))
    .sort((left, right) => right.averageScore - left.averageScore)

  const subjectPerformance = Object.values(groupBy(enrichedStudents, 'subject'))
    .map((group) => ({
      subject: group[0].subject,
      averageScore: roundScore(group.reduce((sum, student) => sum + student.score, 0) / group.length),
      count: group.length,
    }))
    .sort((left, right) => right.averageScore - left.averageScore)

  return {
    enrichedStudents,
    totalStudents,
    totalPassed,
    totalFailed,
    totalExcellent,
    averageScore,
    passRate,
    excellentRate,
    topStudent: topPerformers[0] ?? null,
    topPerformers,
    recentStudents,
    scoreDistribution,
    passFailChart,
    excellentChart,
    classPerformance,
    subjectPerformance,
    performanceBreakdown: [
      {
        label: 'Average Score',
        value: averageScore,
        suffix: '/100',
        tone: 'blue',
      },
      {
        label: 'Pass Rate',
        value: passRate,
        suffix: '%',
        tone: 'green',
      },
      {
        label: 'Excellent Rate',
        value: excellentRate,
        suffix: '%',
        tone: 'amber',
      },
      {
        label: 'Needs Support',
        value: totalFailed,
        suffix: ' students',
        tone: 'red',
      },
    ],
  }
}