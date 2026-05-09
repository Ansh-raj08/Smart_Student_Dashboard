import { useState } from 'react'
import { Badge, Button, Input } from '../ui/Controls.jsx'
import { ProgressBar } from '../ui/Feedback.jsx'
import {
  calculateGrade,
  calculateResult,
  getPerformanceRemark,
  normalizeValue,
} from '../../utils/students.js'

const emptyForm = {
  name: '',
  rollNumber: '',
  classSection: '',
  subject: '',
  score: '',
}

function mapValues(values) {
  return {
    name: values.name ?? '',
    rollNumber: values.rollNumber ?? '',
    classSection: values.classSection ?? '',
    subject: values.subject ?? '',
    score: values.score ?? '',
  }
}

export function StudentForm({
  initialValues,
  existingRollNumbers = [],
  onSubmit,
  onCancel,
  submitLabel = 'Save student',
  cancelLabel = 'Cancel',
  loading = false,
}) {
  const [values, setValues] = useState(() => (initialValues ? mapValues(initialValues) : emptyForm))
  const [errors, setErrors] = useState({})

  const liveScore = Number(values.score) || 0
  const liveResult = calculateResult(liveScore)
  const liveGrade = calculateGrade(liveScore)
  const liveRemark = getPerformanceRemark(liveScore)
  const liveTone = liveResult === 'FAIL' ? 'danger' : liveResult.includes('EXCELLENT') ? 'excellent' : 'success'

  const rollOptions = existingRollNumbers

  function updateField(field, fieldValue) {
    const nextValue = field === 'rollNumber' ? String(fieldValue).toUpperCase() : fieldValue
    setValues((current) => ({ ...current, [field]: nextValue }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    const cleanedName = values.name.trim()
    const cleanedRoll = values.rollNumber.trim().toUpperCase()
    const cleanedClass = values.classSection.trim()
    const cleanedSubject = values.subject.trim()
    const scoreValue = Number(values.score)

    if (!cleanedName) nextErrors.name = 'Student name is required.'
    if (!cleanedRoll) nextErrors.rollNumber = 'Roll number is required.'
    if (!cleanedClass) nextErrors.classSection = 'Class/Section is required.'
    if (!cleanedSubject) nextErrors.subject = 'Subject is required.'
    if (!Number.isFinite(scoreValue) || scoreValue < 0 || scoreValue > 100) {
      nextErrors.score = 'Score must be between 0 and 100.'
    }

    const duplicateRoll = rollOptions.some(
      (rollNumber) => normalizeValue(rollNumber) === normalizeValue(cleanedRoll),
    )

    if (
      duplicateRoll &&
      normalizeValue(initialValues?.rollNumber ?? '') !== normalizeValue(cleanedRoll)
    ) {
      nextErrors.rollNumber = 'Roll number must be unique.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    try {
      onSubmit({
        name: cleanedName,
        rollNumber: cleanedRoll,
        classSection: cleanedClass,
        subject: cleanedSubject,
        score: scoreValue,
      })
    } catch (error) {
      setErrors({ form: error.message || 'Something went wrong while saving the student.' })
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="student-form__grid">
        <div className="student-form__fields card card--soft">
          <div className="section-head section-head--compact">
            <div>
              <span className="eyebrow">Student details</span>
              <h2>{initialValues ? 'Edit student' : 'Add new student'}</h2>
            </div>
          </div>

          {errors.form ? <div className="form-alert form-alert--error">{errors.form}</div> : null}

          <div className="form-grid">
            <Input
              label="Student Name"
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Enter full name"
              error={errors.name}
            />
            <Input
              label="Roll Number"
              value={values.rollNumber}
              onChange={(event) => updateField('rollNumber', event.target.value)}
              placeholder="Unique roll number"
              error={errors.rollNumber}
            />
            <Input
              label="Class / Section"
              value={values.classSection}
              onChange={(event) => updateField('classSection', event.target.value)}
              placeholder="Example: BCA 2A"
              error={errors.classSection}
            />
            <Input
              label="Subject"
              value={values.subject}
              onChange={(event) => updateField('subject', event.target.value)}
              placeholder="Example: Mathematics"
              error={errors.subject}
            />
            <Input
              label="Score"
              type="number"
              min="0"
              max="100"
              step="1"
              value={values.score}
              onChange={(event) => updateField('score', event.target.value)}
              placeholder="0 - 100"
              error={errors.score}
            />
          </div>

          <div className="student-form__actions">
            {onCancel ? (
              <Button type="button" variant="secondary" onClick={onCancel}>
                {cancelLabel}
              </Button>
            ) : null}
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Saving...' : submitLabel}
            </Button>
          </div>
        </div>

        <aside className="student-form__preview card glass-card">
          <span className="eyebrow">Preview</span>
          <h3>{liveResult}</h3>
          <div className="student-form__badges">
            <Badge tone={liveTone}>{liveResult}</Badge>
            <Badge tone={liveScore >= 90 ? 'excellent' : liveScore >= 80 ? 'success' : 'neutral'}>
              Grade {liveGrade}
            </Badge>
          </div>
          <ProgressBar value={liveScore} label="Score preview" />
          <p className="student-form__remark">{liveRemark}</p>
        </aside>
      </div>
    </form>
  )
}