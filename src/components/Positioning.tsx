import { BRAND } from '../brand'

export function Positioning() {
  return (
    <section className="section section--position" id="positioning" aria-labelledby="position-title">
      <div className="container">
        <header className="section__header">
          <p className="section__eyebrow">Category</p>
          <h2 className="section__title" id="position-title">
            Performance Biochemistry
          </h2>
          <p className="section__lede">
            Built for the person already running BPC-157, TB-500, or GHK-Cu — not
            for someone who wants a greens powder with better packaging.
            {` ${BRAND.name}`} sits between clinical peptide suppliers and
            lifestyle wellness drinks, and owns the gap.
          </p>
        </header>

        <div className="continuum" role="list">
          <article className="continuum__col continuum__col--muted" role="listitem">
            <p className="continuum__label">Clinical</p>
            <h3 className="continuum__name">Peptide suppliers</h3>
            <p className="continuum__copy">
              Pharmacology language. Capsules and vials. Peer-reviewed trust —
              inaccessible as a daily ritual.
            </p>
          </article>

          <article className="continuum__col continuum__col--focus" role="listitem">
            <p className="continuum__label">This brand</p>
            <h3 className="continuum__name">{BRAND.name}</h3>
            <p className="continuum__copy">
              Mechanisms + outcomes. Daily drink. Ingredient transparency at
              clinical doses. Protocol stack, not protocol replacement.
            </p>
          </article>

          <article className="continuum__col continuum__col--muted" role="listitem">
            <p className="continuum__label">Lifestyle</p>
            <h3 className="continuum__name">AG1 / IM9</h3>
            <p className="continuum__copy">
              Feel-good framing. Powder sachets for general wellness.
              Peptide-agnostic — built for a different reader.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
