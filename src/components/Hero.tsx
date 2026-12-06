import { BRAND } from '../brand'
import { ProductPouch } from './ProductPouch'

export function Hero() {
  return (
    <header className="hero">
      <div className="hero__atmosphere" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <nav className="nav" aria-label="Primary">
        <div className="container nav__inner">
          <span className="nav__mark">{BRAND.name}</span>
          <a className="nav__cta" href="#waitlist">
            Join waitlist
          </a>
        </div>
      </nav>

      <div className="container hero__shell">
        <div className="hero__copy">
          <h1 className="hero__brand reveal">{BRAND.name}</h1>
          <p className="hero__headline reveal reveal-d1">
            The foundation layer for your peptide protocol.
          </p>
          <p className="hero__support reveal reveal-d2">
            A daily foundation drink for collagen synthesis, tissue repair, and GH
            pulsatility — formulated to stack with your stack, not replace it.
          </p>
          <div className="hero__actions reveal reveal-d3">
            <a className="btn btn--primary" href="#waitlist">
              Join the waitlist
            </a>
            <a className="btn btn--ghost" href="#formula">
              See the formula
            </a>
          </div>
          <p className="hero__meta reveal reveal-d4">{BRAND.productLine}</p>
        </div>

        <div className="hero__visual reveal reveal-d2" aria-hidden="true">
          <ProductPouch />
        </div>
      </div>
    </header>
  )
}
