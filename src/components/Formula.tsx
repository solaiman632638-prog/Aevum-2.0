import { FORMULA } from '../brand'

export function Formula() {
  return (
    <section className="section section--formula" id="formula" aria-labelledby="formula-title">
      <div className="container">
        <header className="section__header">
          <p className="section__eyebrow">Formula</p>
          <h2 className="section__title" id="formula-title">
            Full doses. No blends.
          </h2>
          <p className="section__lede">
            Every ingredient supports a pathway peptide-protocol users already
            target — collagen, inflammation modulation, nitric oxide, GH axis
            substrate. Nothing that interferes with endogenous feedback loops.
          </p>
        </header>

        <div className="formula" role="table" aria-label="Full formula doses">
          <div className="formula__head" role="row">
            <span role="columnheader">Ingredient</span>
            <span role="columnheader">Dose</span>
            <span role="columnheader">Mechanism</span>
            <span role="columnheader">Protocol synergy</span>
          </div>
          {FORMULA.map((row) => (
            <div className="formula__row" role="row" key={row.ingredient}>
              <div className="formula__ingredient" role="cell">
                {row.ingredient}
              </div>
              <div className="formula__dose" role="cell">
                {row.dose}
              </div>
              <div className="formula__mechanism" role="cell">
                {row.mechanism}
              </div>
              <div className="formula__synergy" role="cell">
                {row.synergy}
              </div>
            </div>
          ))}
        </div>

        <p className="formula-note">
          No exogenous hormones. No GH secretagogues. No testosterone precursors.
          The drink supports substrate availability; peptides do the signaling.
        </p>
      </div>
    </section>
  )
}
