import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Loader2, Sparkles } from 'lucide-react'
import { Button } from './Controls.jsx'

function classNames(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function LoadingScreen({ title = 'Loading', subtitle = 'Please wait while we prepare the dashboard.' }) {
  return (
    <section className="loading-screen">
      <div className="loading-screen__panel card glass-card">
        <div className="loading-screen__hero">
          <span className="loading-screen__spinner">
            <Loader2 size={28} />
          </span>
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
        </div>

        <div className="loading-screen__grid">
          <div className="skeleton-card skeleton-card--large" />
          <div className="skeleton-card" />
          <div className="skeleton-card" />
        </div>
      </div>
    </section>
  )
}

export function EmptyState({ icon: Icon = Sparkles, title, description, action }) {
  return (
    <div className="empty-state card glass-card">
      <span className="empty-state__icon">
        <Icon size={24} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action ? <div className="empty-state__action">{action}</div> : null}
    </div>
  )
}

export function Modal({ open, title, description, children, onClose, size = 'md' }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={classNames('modal', `modal--${size}`)}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            onClick={(event) => event.stopPropagation()}
          >
            {(title || description) && (
              <div className="modal__header">
                <div>
                  {title ? <h3>{title}</h3> : null}
                  {description ? <p>{description}</p> : null}
                </div>
                <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close dialog">
                  <ArrowLeft size={16} />
                </Button>
              </div>
            )}
            <div className="modal__body">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export function ConfirmDialog({
  open,
  title = 'Confirm action',
  description = 'This change cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmTone = 'danger',
  onConfirm,
  onClose,
}) {
  return (
    <Modal open={open} title={title} description={description} onClose={onClose} size="sm">
      <div className="modal__footer modal__footer--stacked">
        <Button variant="secondary" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button variant={confirmTone} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div className="pagination card glass-card">
      <Button variant="ghost" size="sm" onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1}>
        <ArrowLeft size={16} />
        Previous
      </Button>

      <div className="pagination__pages">
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={classNames('pagination__page', page === currentPage && 'pagination__page--active')}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        Next
        <ArrowRight size={16} />
      </Button>
    </div>
  )
}

export function ProgressBar({ value = 0, label }) {
  const boundedValue = Math.max(0, Math.min(100, Number(value) || 0))

  return (
    <div className="progress-block">
      {label ? <div className="progress-block__label">{label}</div> : null}
      <div className="progress-bar" aria-hidden="true">
        <motion.span
          className="progress-bar__fill"
          initial={{ width: 0 }}
          animate={{ width: `${boundedValue}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <div className="progress-block__value">{boundedValue}%</div>
    </div>
  )
}