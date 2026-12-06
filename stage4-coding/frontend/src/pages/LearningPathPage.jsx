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
            <span className="lp__chip-dot" aria-hidden="true" />
            Your build journey
          </span>
          <h1 className="lp__headline">From raw data to a real product.</h1>
          <p className="lp__lead">
            Follow the path in order. Select a phase to explore the skills, tools, and decisions that
            bring it to life.
          </p>
          <div className="lp__divider" aria-hidden="true">
            <span />
            <span className="lp__divider-dot" />
            <span />
          </div>
        </section>

        <RoadmapMap activeId={activeId} onSelect={setActiveId} />
      </main>

      <PhasePanel phase={phase} />

      <button type="button" className="lp__help" aria-label="Help" title="Help">?</button>
    </div>
  )
}