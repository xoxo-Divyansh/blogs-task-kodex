import { Link } from 'react-router-dom'
import { PenLineIcon } from './IconMark'

export function AuthForm({
  title,
  description,
  submitLabel,
  alternateText,
  alternateLabel,
  alternateTo,
  showName = false,
}) {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <section className="auth-main">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-header">
          <div className="auth-mark">
            <PenLineIcon className="mark-icon inverse" />
          </div>
          <h1 id="auth-title">{title}</h1>
          <p>{description}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {showName ? (
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" type="text" placeholder="John Doe" required />
            </div>
          ) : null}

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button className="button primary full" type="submit">
            {submitLabel}
          </button>
        </form>

        <p className="auth-switch">
          {alternateText}{' '}
          <Link to={alternateTo}>{alternateLabel}</Link>
        </p>
      </section>
    </section>
  )
}
