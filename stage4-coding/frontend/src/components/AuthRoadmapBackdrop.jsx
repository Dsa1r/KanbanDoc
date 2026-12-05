const ROAD =
  'M -30 455 C 30 400 90 330 170 275 C 230 235 300 200 370 199 C 450 198 530 235 600 290 ' +
  'C 700 365 880 560 1030 575 C 1080 582 1130 592 1180 585 C 1290 570 1380 470 1450 400 ' +
  'C 1500 350 1550 305 1640 300'

const PHASES = [
  { n: '01', name: 'Database', x: 144, y: 250, side: 'left', color: 'var(--primary)' },
  { n: '02', name: 'Backend', x: 1207, y: 554, side: 'left', color: 'var(--gold)' },
  { n: '03', name: 'Frontend', x: 1334, y: 360, side: 'right', color: 'var(--secondary-deep)' },
]

const W = 160
const H = 48

export default function AuthRoadmapBackdrop() {
  return (
    <svg
      className="auth-roadmap"
      viewBox="0 0 1600 800"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="auth-road-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1600" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--sakura)' }} />
        <stop offset="0.4" style={{ stopColor: 'var(--sakura)' }} />
        <stop offset="0.62" style={{ stopColor: 'var(--surface-alt)' }} />
        <stop offset="1" style={{ stopColor: 'var(--border)' }} />
        </linearGradient>
      </defs>

      <path d={ROAD} className="auth-roadmap__road" />
      <path d={ROAD} className="auth-roadmap__dots" />

      {PHASES.map((p) => {
        const circleX = p.side === 'left' ? 24 : W - 24
        const textX = p.side === 'left' ? 58 : 24
        return (
          <g key={p.n} className="auth-roadmap__phase" transform={`translate(${p.x} ${p.y})`}>
            <rect width={W} height={H} rx={H / 2} className="auth-roadmap__pill" />
            <circle cx={circleX} cy={H / 2} r="22" className="auth-roadmap__node" />
            <text x={circleX} y={H / 2} className="auth-roadmap__num" style={{ fill: p.color }}
              textAnchor="middle" dominantBaseline="central">
              {p.n}
            </text>
            <text x={textX} y="19" className="auth-roadmap__label">PHASE {Number(p.n)}</text>
            <text x={textX} y="35" className="auth-roadmap__name">{p.name}</text>
          </g>
        )
      })}
    </svg>
  )
}
