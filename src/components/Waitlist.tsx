import { useState, type FormEvent } from 'react'
import { BRAND, WAITLIST_STORAGE_KEY } from '../brand'

type Status = 'idle' | 'ok' | 'err' | 'dup'

function readEmails(): string[] {
  try {
    const raw = localStorage.getItem(WAITLIST_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.filter((e) => typeof e === 'string') : []
  } catch {
    return []
  }
}

function persistEmail(email: string): Status {
  const normalized = email.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return 'err'

  const existing = readEmails()
  if (existing.includes(normalized)) return 'dup'

  const next = [...existing, normalized]
  localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(next))
  return 'ok'
}

export function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = persistEmail(email)
    setStatus(result)
    if (result === 'ok') setEmail('')
  }

  const message =
    status === 'ok'
      ? 'You are on the list. We will reach out before open access.'
      : status === 'dup'
        ? 'That email is already on the waitlist.'
        : status === 'err'
          ? 'Enter a valid email address.'
          : 'No spam. Protocol-first updates only.'

  return (
    <section className="section section--waitlist" id="waitlist" aria-labelledby="waitlist-title">
      <div className="container waitlist">
        <header className="section__header" style={{ marginBottom: 0 }}>
          <p className="section__eyebrow">Access</p>
          <h2 className="section__title" id="waitlist-title">
            First thousand only.
          </h2>
          <p className="section__lede">
            {BRAND.name} launches to peptide-protocol users first — community
            seeding before open DTC. Join the waitlist for early access and the
            protocol pairing guide.
          </p>
        </header>

        <div>
          <form className="waitlist__form" onSubmit={onSubmit} noValidate>
            <div className="waitlist__row">
              <div className="waitlist__field">
                <label className="waitlist__label" htmlFor="waitlist-email">
                  Email
                </label>
                <input
                  id="waitlist-email"
                  className="waitlist__input"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status !== 'idle') setStatus('idle')
                  }}
                  required
                  aria-describedby="waitlist-status"
                />
              </div>
              <button className="btn btn--primary" type="submit">
                  Join subscription waitlist
              </button>
            </div>
            <p
              id="waitlist-status"
              className={
                status === 'ok' || status === 'dup'
                  ? 'waitlist__status waitlist__status--ok'
                  : status === 'err'
                    ? 'waitlist__status waitlist__status--err'
                    : 'waitlist__status'
              }
              role="status"
            >
              {message}
            </p>
          </form>

          <aside className="waitlist__aside">
            <p>
              Direct subscription model. Target <strong>{BRAND.priceRange}</strong>.
              Not sold in retail. Not a peptide. Not a replacement for one.
            </p>
            <p className="waitlist__price">DTC · monthly · protocol guide in box</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
