import { useState } from 'react'
import { PHASES } from '../data/phases.js'
import RoadmapMap from '../components/RoadmapMap.jsx'
import PhasePanel from '../components/PhasePanel.jsx'
import '../styles/learningPath.css'

export default function LearningPathPage() {
  const [activeId, setActiveId] = useState(1)
  const phase = PHASES.find((p) => p.id === activeId)

  return (
    <div className="lp">
      <main className="lp__main">
        <section className="lp__hero">
          <span className="lp__chip">
            <span className="lp__chip-icon" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="19" r="3" />
                <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                <circle cx="18" cy="5" r="3" />
              </svg>
            </span>
            Your build journey
          </span>
          <h1 className="lp__headline">From raw data to a real product.</h1>
          <p className="lp__lead">
            Follow the path in order. Select a phase to explore the skills, tools, and decisions that
            bring it to life.
          </p>
        </section>

        <RoadmapMap activeId={activeId} onSelect={setActiveId} />
      </main>

      <PhasePanel phase={phase} />

      <button type="button" className="lp__help" aria-label="Help" title="Help">?</button>
    </div>
  )
}