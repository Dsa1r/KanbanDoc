import { useEffect, useRef } from 'react'
import { PHASES } from '../data/phases.js'

function Section({ title, children }) {
  return (
    <section className="panel-section">
      <h3 className="panel-section__title">{title}</h3>
      <span className="panel-section__rule" />
      {children}
    </section>
  )
}

export default function PhasePanel({ phase }) {
  const bodyRef = useRef(null)
  
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 })
  }, [phase.id])

  return (
    <aside className="panel" aria-label={`${phase.name} details`}>
      <header className="panel__head">
        <div className="panel__head-row">
          <div>
            <p className="panel__eyebrow">
              <span className="panel__eyebrow-dot" aria-hidden="true" />
              Phase {phase.id} of {PHASES.length}
            </p>
            <h2 className="panel__title">{phase.name}</h2>
          </div>
        </div>
        <span className="panel__rule" />
        <p className="panel__summary">{phase.summary}</p>

        <div className="segments" aria-hidden="true">
          {PHASES.map((p) => (
            <span key={p.id} className={p.id === phase.id ? 'is-current' : ''} />
          ))}
        </div>
      </header>

      <div className="panel__body" ref={bodyRef}>
        <Section title="Why It Matters">
          <p className="panel__text">{phase.why}</p>
        </Section>

        <Section title="What to Build">
          <ol className="build-list">
            {phase.build.map((step, i) => (
              <li key={step}>
                <span>{i + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </Section>

          <Section title="Tools & Resources">
          <ul className="tool-list">
            {phase.tools.map((t) => (
              <li key={t.name}>
                <a href={t.url} target="_blank" rel="noreferrer">
                  <span className="tool-list__name">{t.name}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                  <span className="tool-list__note">{t.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </aside>
  )
}