import { BRAND } from '../brand'

export function Hero() {
  return (
    <header className="hero">
      <div className="hero__atmosphere" aria-hidden="true" />
      <div className="hero__scan" aria-hidden="true" />

      <nav className="nav" aria-label="Primary">
        <div className="container nav__inner">
          <span className="nav__mark">{BRAND.name}</span>
          <a className="nav__cta" href="#waitlist">
            Join waitlist
          </a>
        </div>
      </nav>

      <div className="container hero__shell">
        <h1 className="hero__brand reveal">
          <span>{BRAND.name}</span>
        </h1>
        <div className="hero__copy">
          <p className="hero__headline reveal reveal-d1">
            The foundation layer for your peptide protocol.
          </p>
          <p className="hero__support reveal reveal-d2">
            A daily foundation drink for collagen synthesis, tissue repair, and GH
            pulsatility — formulated to stack with your stack, not replace it.
          </p>
          <div className="hero__actions reveal reveal-d3">
            <a className="btn btn--primary" href="#waitlist">
              Request access
            </a>
            <a className="btn btn--ghost" href="#formula">
              Full formula
            </a>
          </div>
          <p className="hero__meta reveal reveal-d4">{BRAND.productLine}</p>
        </div>
      </div>
    </header>
  )
}
