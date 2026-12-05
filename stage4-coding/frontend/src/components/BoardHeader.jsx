
import { Link } from 'react-router-dom';
import './BoardHeaderOptions.css';

const ROUTE_SEGMENTS = [
  {
    start: [20, 125],
    control1: [120, 85],
    control2: [215, 45],
    end: [330, 70],
  },
  {
    start: [330, 70],
    control1: [440, 95],
    control2: [535, 140],
    end: [660, 105],
  },
  {
    start: [660, 105],
    control1: [770, 65],
    control2: [865, 30],
    end: [975, 48],
  },
];

const STAGE_INFO = {
  db: {
    name: 'Database',
    icon: '▤',
  },
  backend: {
    name: 'Backend',
    icon: '</>',
  },
  frontend: {
    name: 'Frontend',
    icon: '▣',
  },
};

function getPoint(segment, percentage) {
  const t = Math.max(0, Math.min(100, percentage)) / 100;
  const u = 1 - t;

  const [x0, y0] = segment.start;
  const [x1, y1] = segment.control1;
  const [x2, y2] = segment.control2;
  const [x3, y3] = segment.end;

  return {
    x:
      u ** 3 * x0 +
      3 * u ** 2 * t * x1 +
      3 * u * t ** 2 * x2 +
      t ** 3 * x3,

    y:
      u ** 3 * y0 +
      3 * u ** 2 * t * y1 +
      3 * u * t ** 2 * y2 +
      t ** 3 * y3,
  };
}

function getSegmentPath(segment) {
  return `
    M ${segment.start[0]} ${segment.start[1]}
    C ${segment.control1[0]} ${segment.control1[1]},
      ${segment.control2[0]} ${segment.control2[1]},
      ${segment.end[0]} ${segment.end[1]}
  `;
}

const FULL_ROUTE_PATH = ROUTE_SEGMENTS
  .map((segment, index) => {
    if (index === 0) {
      return getSegmentPath(segment);
    }

    return `
      C ${segment.control1[0]} ${segment.control1[1]},
        ${segment.control2[0]} ${segment.control2[1]},
        ${segment.end[0]} ${segment.end[1]}
    `;
  })
  .join(' ');

export default function BoardHeader({
  projectName,
  description,
  progress,
  stages,
  stageProgress = {},
  activeStages = [],
  onToggleStage,
  backTo,
  showTaskOptions = false,
  onAiGenerate,
  onAddManual,
}) {
  return (
    <header className="board-header">

      {backTo && (
        <Link to={backTo} className="board-header__back">
          ← Projects
        </Link>
      )}

      {/* Top row: Project name + Journey + Actions */}
      <div className="board-header__top">

        {/* Project identity */}
        <div className="board-header__identity">
          <h1 className="board-header__title">
            {projectName}
          </h1>

          {description && (
            <p className="board-header__description">
              {description}
            </p>
          )}
        </div>

        {/* Development Journey */}
        <section className="stage-route">

          <div className="stage-route__heading">
            <h2 className="stage-route__title">
              Development Journey
            </h2>
          </div>

          <div className="stage-route__canvas">
            <p className="stage-route__hint">
  Select a stage station to view its tasks
</p>

            <svg
              className="stage-route__svg"
              viewBox="0 0 1000 180"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Road */}
              <path
                d={FULL_ROUTE_PATH}
                className="stage-route__track"
              />

              {/* Completed road for each stage */}
              {stages.map((stage, index) => {
                const percentage =
                  stageProgress[stage.id]?.percentage ?? 0;

                return (
                  <path
                    key={stage.id}
                    d={getSegmentPath(ROUTE_SEGMENTS[index])}
                    pathLength="100"
                    className="stage-route__completed"
                    style={{
                      strokeDasharray: `${percentage} 100`,
                    }}
                  />
                );
              })}

              {/* Road markings */}
              <path
                d={FULL_ROUTE_PATH}
                className="stage-route__markings"
              />

              {/* Decorative trees */}
              <g className="stage-route__trees">

                <g transform="translate(95 105)">
                  <path
                    d="M0 12 L0 34"
                    className="tree-trunk"
                  />
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="10"
                    ry="17"
                    className="tree-leaves"
                  />
                  <path
                    d="M-5 2 L2 10 L5 4"
                    className="tree-detail"
                  />
                </g>

                <g transform="translate(520 125)">
                  <path
                    d="M0 10 L0 32"
                    className="tree-trunk"
                  />
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="9"
                    ry="16"
                    className="tree-leaves"
                  />
                  <path
                    d="M-4 2 L2 8 L4 3"
                    className="tree-detail"
                  />
                </g>

                <g transform="translate(855 105)">
                  <path
                    d="M0 10 L0 32"
                    className="tree-trunk"
                  />
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="10"
                    ry="17"
                    className="tree-leaves"
                  />
                  <path
                    d="M-5 2 L2 9 L5 3"
                    className="tree-detail"
                  />
                </g>
              </g>

              {/* Finish flag */}
              <g
                className="stage-route__finish"
                transform="translate(982 43)"
              >
                <path d="M0 0 L0 43" />
                <path d="M0 1 L25 7 L0 15 Z" />
              </g>
            </svg>

            {/* Moving stage markers */}
            {stages.map((stage, index) => {
              const data = stageProgress[stage.id] ?? {
                percentage: 0,
                completed: 0,
                total: 0,
              };

              const point = getPoint(
                ROUTE_SEGMENTS[index],
                data.percentage
              );

              const info = STAGE_INFO[stage.id] ?? {
                name: stage.label,
                icon: '●',
              };

              return (
                <div
                  key={stage.id}
                  className="stage-runner"
                  style={{
                    left: `${point.x / 10}%`,
                    top: `${(point.y / 180) * 100}%`,
                  }}
                  title={`${info.name}: ${data.percentage}%`}
                  aria-label={`${info.name} progress ${data.percentage}%`}
                >
                  {info.icon}
                </div>
              );
            })}

            {/* Fixed stage stations */}
            {stages.map((stage, index) => {
              const endpoint = ROUTE_SEGMENTS[index].end;

              const data = stageProgress[stage.id] ?? {
                percentage: 0,
                completed: 0,
                total: 0,
              };

              const info = STAGE_INFO[stage.id] ?? {
                name: stage.label,
              };

              const isActive = activeStages.includes(stage.id);

              const isComplete =
                data.total > 0 && data.percentage === 100;

              return (
                <button
                  key={stage.id}
                  type="button"
                  className={[
                    'stage-station',
                    isActive ? 'stage-station--active' : '',
                    isComplete ? 'stage-station--complete' : '',
                    `stage-station--${stage.id}`,
                  ].filter(Boolean).join(' ')}
                  style={{
                    left: `${endpoint[0] / 10}%`,
                    top: `${(endpoint[1] / 180) * 100}%`,
                  }}
                  onClick={() => onToggleStage(stage.id)}
                  aria-pressed={isActive}
                  aria-label={`Filter ${info.name} tasks`}
                  title={`Filter ${info.name} tasks`}
                >
                  <svg
  className="stage-station__building"
  viewBox="0 0 48 48"
  aria-hidden="true"
>
  <path
    d="M7 42V15L24 5L41 15V42H7Z"
    fill="currentColor"
  />
  <path
    d="M18 42V29H30V42"
    fill="var(--color-surface)"
  />
  <path
    d="M13 19H18V24H13ZM30 19H35V24H30Z"
    fill="var(--color-surface)"
  />
  <path
    d="M21 12H27V17H21Z"
    fill="var(--color-surface)"
  />
</svg>

                  <span className="stage-station__label">
                    <strong>{info.name}</strong>
                    <span>
                      {data.percentage}% · {data.completed}/{data.total}
                    </span>
                  </span>
                </button>
              );
            })}

          </div>
        </section>

        {/* AI and Manual buttons */}
        {showTaskOptions && (
          <div
            className="board-header__options"
            role="group"
            aria-label="Add tasks"
          >
            <button
              type="button"
              className="header-option"
              onClick={onAiGenerate}
            >
              <span className="header-option__icon">✦</span>
              <span>Generate with AI</span>
            </button>

            <button
              type="button"
              className="header-option"
              onClick={onAddManual}
            >
              <span className="header-option__icon">+</span>
              <span>Add tasks manually</span>
            </button>
          </div>
        )}

      </div>

      {/* Overall Progress: all project tasks */}
      <div className="board-header__bottom">

        <div className="board-header__progress">

          <div className="board-header__progress-label">
            <span>Overall Progress</span>
            <strong>{progress}%</strong>
          </div>

          <div
            className="board-header__track"
            role="progressbar"
            aria-label="Overall project progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="board-header__fill"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>

      </div>

    </header>
  );
}
