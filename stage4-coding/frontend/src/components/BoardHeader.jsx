import { Link } from 'react-router-dom';
import './BoardHeaderOptions.css';

// Each stage has its own curved path
const ROUTE_SEGMENTS = [
  {
    start: [65, 150],
    control1: [135, 150],
    control2: [235, 35],
    end: [330, 55],
  },
  {
    start: [330, 55],
    control1: [430, 75],
    control2: [545, 185],
    end: [665, 145],
  },
  {
    start: [665, 145],
    control1: [760, 105],
    control2: [850, 25],
    end: [940, 55],
  },
];

// Calculate a point on a cubic Bézier curve
function getPointOnCurve(segment, percentage) {
  const t = Math.max(0, Math.min(1, percentage / 100));
  const inverse = 1 - t;

  const [x0, y0] = segment.start;
  const [x1, y1] = segment.control1;
  const [x2, y2] = segment.control2;
  const [x3, y3] = segment.end;

  const x =
    inverse ** 3 * x0 +
    3 * inverse ** 2 * t * x1 +
    3 * inverse * t ** 2 * x2 +
    t ** 3 * x3;

  const y =
    inverse ** 3 * y0 +
    3 * inverse ** 2 * t * y1 +
    3 * inverse * t ** 2 * y2 +
    t ** 3 * y3;

  return { x, y };
}

const STAGE_NAMES = {
  db: 'Database',
  backend: 'Backend',
  frontend: 'Frontend',
};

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
            <span className="header-option__icon">
              ✦
            </span>
            <span>Generate with AI</span>
          </button>

          <button
            type="button"
            className="header-option"
            onClick={onAddManual}
          >
            <span className="header-option__icon">
              +
            </span>
            <span>Add tasks manually</span>
          </button>
        </div>
      )}

      <div className="board-header__bottom">

        {/* Overall project progress */}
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

        {/* Independent stage progress route */}
        <div className="stage-route">

          <div className="stage-route__heading">
            <span className="stage-route__title">
              Development Journey
            </span>
            <span className="stage-route__hint">
              Select a station to filter tasks
            </span>
          </div>

          <div className="stage-route__canvas">

            <svg
              className="stage-route__svg"
              viewBox="0 0 1000 210"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {ROUTE_SEGMENTS.map((segment, index) => {
                const path = `
                  M ${segment.start[0]} ${segment.start[1]}
                  C ${segment.control1[0]} ${segment.control1[1]},
                    ${segment.control2[0]} ${segment.control2[1]},
                    ${segment.end[0]} ${segment.end[1]}
                `;

                const stage = stages[index];
                const percentage =
                  stageProgress[stage?.id]?.percentage ?? 0;

                const point = getPointOnCurve(
                  segment,
                  percentage
                );

                return (
                  <g key={stage.id}>
                    <path
                      d={path}
                      className="stage-route__track"
                    />

                    <path
                      d={path}
                      pathLength="100"
                      className="stage-route__completed"
                      style={{
                        strokeDasharray: `${percentage} 100`,
                      }}
                    />

                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="11"
                      className="stage-route__moving-dot"
                    />

                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="4"
                      className="stage-route__moving-dot-center"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Interactive stage stations */}
            {stages.map((stage, index) => {
              const data = stageProgress[stage.id] ?? {
                percentage: 0,
                completed: 0,
                total: 0,
              };

              const isActive = activeStages.includes(stage.id);
              const isComplete = data.total > 0 &&
                data.percentage === 100;

              return (
                <button
                  key={stage.id}
                  type="button"
                  className={[
                    'stage-station',
                    `stage-station--${stage.id}`,
                    isActive ? 'stage-station--active' : '',
                    isComplete ? 'stage-station--complete' : '',
                  ].filter(Boolean).join(' ')}
                  onClick={() => onToggleStage(stage.id)}
                  aria-pressed={isActive}
                  aria-label={`${STAGE_NAMES[stage.id] || stage.label}: ${data.completed} of ${data.total} tasks completed. ${isActive ? 'Filtering active' : 'Click to filter'}`}
                  title={`${data.completed}/${data.total} tasks completed`}
                >
                  <span className="stage-station__marker">
                    {isComplete ? '✓' : index + 1}
                  </span>

                  <span className="stage-station__info">
                    <span className="stage-station__name">
                      {STAGE_NAMES[stage.id] || stage.label}
                    </span>

                    <span className="stage-station__percentage">
                      {data.percentage}%
                    </span>

                    <span className="stage-station__count">
                      {data.completed}/{data.total} tasks
                    </span>
                  </span>
                </button>
              );
            })}

          </div>

          <p className="stage-route__filter-note">
            {activeStages.length === 0
              ? 'Showing all stages'
              : `Filtering: ${stages
                  .filter((stage) =>
                    activeStages.includes(stage.id)
                  )
                  .map((stage) =>
                    STAGE_NAMES[stage.id] || stage.label
                  )
                  .join(', ')}`}
          </p>

        </div>
      </div>
    </header>
  );
}