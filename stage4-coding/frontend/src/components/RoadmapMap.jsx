import { PHASES, MAP_SIZE } from '../data/phases.js'

const pct = (v, total) => `${(v / total) * 100}%`

const CARD_WIDTH = 200

const PATH = 'M340 14 C 340 60, 250 60, 250 100 C 250 180, 430 180, 430 260 C 430 340, 250 340, 250 420 C 250 460, 340 470, 340 506'

const ICONS = {
  1: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
  2: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  3: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
}

function PhaseIcon({ id }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[id]}
    </svg>
  )
}

export default function RoadmapMap({ activeId, onSelect }) {
  return (
    <div className="roadmap" style={{ aspectRatio: `${MAP_SIZE.w} / ${MAP_SIZE.h}` }}>
      <span className="roadmap__glow roadmap__glow--pink" aria-hidden="true" />
      <span className="roadmap__glow roadmap__glow--gold" aria-hidden="true" />
      <span className="roadmap__glow roadmap__glow--green" aria-hidden="true" />

      <svg className="roadmap__path" viewBox={`0 0 ${MAP_SIZE.w} ${MAP_SIZE.h}`} aria-hidden="true">
        <defs>
          <linearGradient id="roadmap-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2E4A3B" />
            <stop offset="0.5" stopColor="#C8372D" />
            <stop offset="1" stopColor="#C79A3B" />
          </linearGradient>
        </defs>
        <path d={PATH} className="roadmap__line" />
        <circle cx="340" cy="14" r="10" className="roadmap__end-ring roadmap__end-ring--start" />
        <circle cx="340" cy="14" r="4" className="roadmap__end roadmap__end--start" />
        <circle cx="340" cy="506" r="10" className="roadmap__end-ring roadmap__end-ring--launch" />
        <circle cx="340" cy="506" r="4" className="roadmap__end roadmap__end--launch" />
      </svg>

      <span className="roadmap__tag" style={{ left: pct(358, MAP_SIZE.w), top: pct(6, MAP_SIZE.h) }}>
        Start
      </span>
      <span className="roadmap__tag roadmap__tag--launch" style={{ left: pct(358, MAP_SIZE.w), top: pct(498, MAP_SIZE.h) }}>
        Launch
      </span>

      {PHASES.map((p) => {
        const active = p.id === activeId
        const { cx, cy, r, card } = p.pos
        const num = String(p.id).padStart(2, '0')
        return (
          <div key={p.id} className={`phase ${active ? 'is-active' : ''}`}>
            <button
              type="button"
              className="phase__node"
              aria-label={`Open ${p.name}`}
              aria-pressed={active}
              onClick={() => onSelect(p.id)}
              style={{
                left: pct(cx - r, MAP_SIZE.w),
                top: pct(cy - r, MAP_SIZE.h),
                width: pct(r * 2, MAP_SIZE.w),
              }}
            >
              {num}
            </button>
            <button
              type="button"
              className="phase__card"
              aria-pressed={active}
              onClick={() => onSelect(p.id)}
              style={{
                left: pct(card.x, MAP_SIZE.w),
                top: pct(card.y, MAP_SIZE.h),
                width: pct(CARD_WIDTH, MAP_SIZE.w),
              }}
            >
              <span className="phase__head">
                <span className="phase__icon">
                  <PhaseIcon id={p.id} />
                </span>
                <span>
                  <span className="phase__label">Phase {p.id}</span>
                  <span className="phase__name">{p.name}</span>
                </span>
              </span>
              <span className="phase__summary">{p.summary}</span>
            </button>
          </div>
        )
      })}
    </div>
  )
}
