import { Link } from 'react-router-dom';
import './BoardHeaderOptions.css';

const ROUTE_SEGMENTS = [
  {
    start: [20, 120],
    control1: [100, 80],
    control2: [205, 45],
    end: [300, 75],
  },
  {
    start: [340, 75],
    control1: [430, 95],
    control2: [530, 145],
    end: [630, 110],
  },
  {
    start: [670, 110],
    control1: [760, 75],
    control2: [860, 30],
    end: [960, 50],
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
  const t = Math.max(0, Math.min(1, percentage / 100));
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

function getPath(segment) {
  return `
    M ${segment.start[0]} ${segment.start[1]}
    C ${segment.control1[0]} ${segment.control1[1]},
      ${segment.control2[0]} ${segment.control2[1]},
      ${segment.end[0]} ${segment.end[1]}
  `;
}

export default function BoardHeader({
  projectName,
  description,
  progress,
  stages,
  stageProgress = {},
  activeStages,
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

      <h1 className="board-header__title">
        {projectName}
      </h1>

      {description && (
        <p className="board-header__description">
          {description}
        </p>
      )}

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

      <div className="board-header__bottom">

        {/* Overall progress across ALL tasks */}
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

        {/* Development Journey */}
        <section className="stage-route">

          <div className="stage-route__heading">
            <span className="stage-route__title">
              Project Development Journey
            </span>

            <span className="stage-route__live">
              <span />
              Live Progress
            </span>
          </div>

          <div className="stage-route__canvas">

            <svg
              className="stage-route__svg"
              viewBox="0 0 1000 160"
              preserveAspectRatio="none"
              aria-hidden="true"
            >

              {/* Road connectors */}
              <path
                d="M 300 75 L 340 75"
                className="stage-route__track"
              />

              <path
                d="M 630 110 L 670 110"
                className="stage-route__track"
              />

              {ROUTE_SEGMENTS.map((segment, index) => {
                const stage = stages[index];

                const percentage =
                  stageProgress[stage.id]?.percentage ?? 0;

                const path = getPath(segment);

                return (
                  <g key={stage.id}>
                    {/* Full road */}
                    <path
                      d={path}
                      className="stage-route__track"
                    />

                    {/* Completed part */}
                    <path
                      d={path}
                      pathLength="100"
                      className="stage-route__completed"
                      style={{
                        strokeDasharray: `${percentage} 100`,
                      }}
                    />

                    {/* Road markings */}
                    <path
                      d={path}
                      className="stage-route__markings"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Moving stages */}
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

              const isComplete =
                data.total > 0 && data.percentage === 100;

              const info = STAGE_INFO[stage.id] ?? {
                name: stage.label,
                icon: '●',
              };

              return (
                <div
                  key={stage.id}
                  className={[
                    'stage-runner',
                    isComplete ? 'stage-runner--complete' : '',
                  ].filter(Boolean).join(' ')}
                  style={{
                    left: `${point.x / 10}%`,
                    top: `${(point.y / 160) * 100}%`,
                  }}
                  aria-label={`${info.name}: ${data.percentage}%`}
                  title={`${info.name}: ${data.completed}/${data.total}`}
                >
                  <span className="stage-runner__icon">
                    {info.icon}
                  </span>
                </div>
              );
            })}

            {/* Fixed end stations */}
            {stages.map((stage, index) => {
              const segment = ROUTE_SEGMENTS[index];
              const data = stageProgress[stage.id] ?? {
                percentage: 0,
                completed: 0,
                total: 0,
              };

              const isActive = activeStages.includes(stage.id);
              const isComplete =
                data.total > 0 && data.percentage === 100;

              const info = STAGE_INFO[stage.id] ?? {
                name: stage.label,
              };

              const endpoint = segment.end;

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
                    top: `${(endpoint[1] / 160) * 100}%`,
                  }}
                  onClick={() => onToggleStage(stage.id)}
                  aria-pressed={isActive}
                  title={`Filter ${info.name} tasks`}
                >
                  <span className="stage-station__pin">
                    {isComplete ? '✓' : '⚑'}
                  </span>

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

          <p className="stage-route__hint">
            Select an end station to filter its tasks
          </p>

        </section>
      </div>
    </header>
  );
}