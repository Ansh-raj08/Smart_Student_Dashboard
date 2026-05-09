import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useDashboard } from '../context/useDashboard.js'
import { AuthPageLayout } from '../components/layout/AuthPageLayout.jsx'
import { Badge, Button, Input } from '../components/ui/Controls.jsx'

const initialState = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

export function SignupPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { signup } = useDashboard()
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})

  const redirectTo = location.state?.from?.pathname || '/'

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Name is required.'
    if (!form.email.trim()) nextErrors.email = 'Email is required.'
    if (!form.password.trim()) nextErrors.password = 'Password is required.'
    if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters.'
    if (form.password !== form.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    try {
      signup(form)
      navigate(redirectTo, { replace: true })
    } catch (error) {
      setErrors({ form: error.message })
    }
  }

  return (
    <AuthPageLayout
      title="Create account"
      footerLinkText="Sign in"
      footerLinkTo="/login"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-form__header">
          <Badge tone="success">Signup</Badge>
          <h2>Build your profile</h2>
        </div>

        {errors.form ? <div className="form-alert form-alert--error">{errors.form}</div> : null}

        <Input
          label="Full Name"
          value={form.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="Your name"
          error={errors.name}
        />

        <Input
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(event) => updateField('email', event.target.value)}
          placeholder="you@example.com"
          error={errors.email}
        />

        <Input
          label="Password"
          type="password"
          value={form.password}
          onChange={(event) => updateField('password', event.target.value)}
          placeholder="Create a password"
          error={errors.password}
        />

        <Input
          label="Confirm Password"
          type="password"
          value={form.confirmPassword}
          onChange={(event) => updateField('confirmPassword', event.target.value)}
          placeholder="Repeat your password"
          error={errors.confirmPassword}
        />

        <Button type="submit" variant="primary" className="btn--full">
          <UserPlus size={16} />
          Create account
        </Button>
      </form>
    </AuthPageLayout>
  )
}