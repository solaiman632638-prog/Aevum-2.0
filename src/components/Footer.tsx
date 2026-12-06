import { BRAND } from '../brand'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">{BRAND.name}</div>
        <p className="footer__legal">
          {BRAND.name} is a dietary supplement drink. Statements describe
          ingredient function only and have not been evaluated by the FDA or
          Health Canada. This product is not intended to diagnose, treat, cure,
          or prevent any disease. It is not a peptide, does not contain
          therapeutic peptides, and is not a substitute for any peptide protocol
          or medical advice. Consult a qualified clinician before use.
        </p>
        <p className="footer__meta">
          © 2026 {BRAND.name} · {BRAND.productLine}
        </p>
      </div>
    </footer>
  )
}
