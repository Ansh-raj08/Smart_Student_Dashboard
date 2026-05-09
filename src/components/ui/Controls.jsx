import { forwardRef } from 'react'

function classNames(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function Button({ variant = 'primary', size = 'md', className = '', ...props }) {
  return <button className={classNames('btn', `btn--${variant}`, `btn--${size}`, className)} {...props} />
}

export function IconButton({ className = '', active = false, ...props }) {
  return <button className={classNames('icon-btn', active && 'icon-btn--active', className)} {...props} />
}

export const Input = forwardRef(function Input(
  { label, helperText, error, className = '', inputClassName = '', ...props },
  ref,
) {
  return (
    <label className={classNames('field', className)}>
      {label ? <span className="field__label">{label}</span> : null}
      <input ref={ref} className={classNames('input', error && 'input--error', inputClassName)} {...props} />
      {error ? <span className="field__error">{error}</span> : null}
      {!error && helperText ? <span className="field__helper">{helperText}</span> : null}
    </label>
  )
})

export const Select = forwardRef(function Select(
  { label, helperText, error, options = [], className = '', inputClassName = '', ...props },
  ref,
) {
  return (
    <label className={classNames('field', className)}>
      {label ? <span className="field__label">{label}</span> : null}
      <select ref={ref} className={classNames('select', error && 'input--error', inputClassName)} {...props}>
        {options.map((option) => {
          if (typeof option === 'string') {
            return (
              <option key={option} value={option}>
                {option}
              </option>
            )
          }

          return (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          )
        })}
      </select>
      {error ? <span className="field__error">{error}</span> : null}
      {!error && helperText ? <span className="field__helper">{helperText}</span> : null}
    </label>
  )
})

export function Badge({ tone = 'neutral', className = '', children }) {
  return <span className={classNames('badge', `badge--${tone}`, className)}>{children}</span>
}