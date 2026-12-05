import { Link } from 'react-router-dom';
import './BoardHeaderOptions.css';

const STAGE_INFO = {
  db: {
    name: 'Database',
    shortName: 'DB',
    startX: 25,
    endX: 220,
    startY: 85,
    endY: 65,
  },
  backend: {
    name: 'Backend',
    shortName: 'Backend',
    startX: 250,
    endX: 445,
    startY: 65,
    endY: 85,
  },
  frontend: {
    name: 'Frontend',
    shortName: 'Frontend',
    startX: 475,
    endX: 670,
    startY: 85,
    endY: 55,
  },
};

function OfficeBuilding() {
  return (
    <svg
      className="stage-station__building"
      viewBox="0 0 80 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Roof */}
      <rect
        x="5"
        y="17"
        width="70"
        height="5"
        fill="#49372e"
        stroke="#211b18"
        strokeWidth="1.5"
      />

      {/* Building */}
      <rect
        x="9"
        y="22"
        width="62"
        height="75"
        fill="#d7b99d"
        stroke="#30251f"
        strokeWidth="1.5"
      />

      {/* Side wall */}
      <path
        d="M48 22 V97"
        stroke="#8c6c55"
        strokeWidth="1"
      />

      {/* Windows */}
      {[29, 43, 57, 71].map((y) => (
        <g key={y}>
          <rect
            x="15"
            y={y}
            width="27"
            height="10"
            fill="#49372e"
            stroke="#211b18"
            strokeWidth="1"
          />

          <rect
            x="17"
            y={y + 1.5}
            width="23"
            height="7"
            fill="#80b8d3"
            stroke="#314c5b"
            strokeWidth="0.7"
          />

          <path
            d={`M19 ${y + 7} L35 ${y + 2}`}
            stroke="#c5e5f1"
            strokeWidth="1"
            opacity="0.65"
          />
        </g>
      ))}

      {/* Entrance */}
      <rect
        x="27"
        y="84"
        width="17"
        height="13"
        fill="#49372e"
        stroke="#211b18"
        strokeWidth="1"
      />

      <rect
        x="29"
        y="86"
        width="13"
        height="11"
        fill="#80b8d3"
      />

      <path
        d="M35.5 86 V97"
        stroke="#314c5b"
        strokeWidth="1"
      />
    </svg>
  );
}

function getStagePosition(stage, percentage) {
  const info = STAGE_INFO[stage.id];

  const progress = Math.max(
    0,
    Math.min(100, percentage)
  ) / 100;

  const x =
    info.startX +
    (info.endX - info.startX) * progress;

  const y =
    info.startY +
    (info.endY - info.startY) * progress -
    Math.sin(progress * Math.PI) * 24;

  return { x, y };
}

export default function BoardHeader({
  projectName,
  description,
  progress,
  stages,
  tasks = [],
  activeStages,
  onToggleStage,
  backTo,
  showTaskOptions = false,
  onAiGenerate,
  onAddManual,
}) {
  const stageProgress = stages.map((stage) => {
    const stageTasks = tasks.filter(
      (task) => task.stage === stage.id
    );

    const completed = stageTasks.filter(
      (task) => task.status === 'done'
    ).length;

    const total = stageTasks.length;

    const percentage = total
      ? Math.round((completed / total) * 100)
      : 0;

    return {
      ...stage,
      ...STAGE_INFO[stage.id],
      completed,
      total,
      percentage,
      isActive: activeStages.includes(stage.id),
    };
  });

  return (
    <header className="board-header">

      {/* Back link */}
      {backTo && (
        <Link
          to={backTo}
          className="board-header__back"
        >
          ← Projects
        </Link>
      )}

      {/* Header layout */}
      <div className="board-header__top">

        {/* Project information */}
        <div className="board-header__identity">
          <h1 className="board-header__title">
            {projectName}
          </h1>

          {description && (
            <p className="board-header__description">
              {description}
            </p>
          )}

          {/* Overall progress */}
          <div className="board-header__progress">
            <div className="board-header__progress-label">
              <span>Overall Progress</span>
              <strong>{progress}%</strong>
            </div>

            <div
              className="board-header__track"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="board-header__fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Development Journey */}
        <section className="stage-route">

          <div className="stage-route__heading">
            <span className="stage-route__title">
              Project Development Journey
            </span>
          </div>

          <div className="stage-route__canvas">

            <svg
              className="stage-route__svg"
              viewBox="0 0 700 130"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Road background */}
              <path
                d="
                  M 10 85
                  C 85 25, 145 25, 220 65
                  S 365 105, 445 85
                  S 590 25, 690 55
                "
                fill="none"
                stroke="#c9c5bd"
                strokeWidth="9"
                strokeLinecap="round"
              />

              {/* Road dashed line */}
              <path
                d="
                  M 10 85
                  C 85 25, 145 25, 220 65
                  S 365 105, 445 85
                  S 590 25, 690 55
                "
                fill="none"
                stroke="#fffdf8"
                strokeWidth="2"
                strokeDasharray="10 9"
              />

              {/* Trees */}
              {[90, 330, 570].map((x) => (
                <g
                  key={x}
                  transform={`translate(${x}, 0)`}
                >
                  <path
                    d="M0 90 V105"
                    stroke="#75664e"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="0"
                    cy="86"
                    rx="7"
                    ry="12"
                    fill="#91a77a"
                  />
                </g>
              ))}

{/* Red road progress for each stage */}

{/* Database progress */}
<path
  d="M 10 85 C 85 25, 145 25, 220 65"
  fill="none"
  stroke="#c0392b"
  strokeWidth="9"
  strokeLinecap="round"
  pathLength="100"
  strokeDasharray={`${stageProgress.find((stage) => stage.id === 'db')?.percentage ?? 0} 100`}
  opacity="0.85"
/>

{/* Backend progress */}
<path
  d="M 220 65 S 365 105, 445 85"
  fill="none"
  stroke="#c0392b"
  strokeWidth="9"
  strokeLinecap="round"
  pathLength="100"
  strokeDasharray={`${stageProgress.find((stage) => stage.id === 'backend')?.percentage ?? 0} 100`}
  opacity="0.85"
/>

            {/* Frontend progress */}
            <path
              d="M 445 85 S 590 25, 690 55"
              fill="none"
              stroke="#c0392b"
              strokeWidth="9"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray={`${stageProgress.find((stage) => stage.id === 'frontend')?.percentage ?? 0} 100`}
              opacity="0.85"
            />
            </svg>

            {/* Stage stations and moving markers */}
            {stageProgress.map((stage) => {
              const position = getStagePosition(
                stage,
                stage.percentage
              );

              return (
                <div
                  className="stage-route__stage"
                  key={stage.id}
                >

                  {/* Stage information */}
                  <div
                    className={`stage-station__label stage-station__label--${stage.id}`}
                    style={{
                      left: `${(STAGE_INFO[stage.id].endX / 700) * 100}%`,
                      top: `${((STAGE_INFO[stage.id].endY - 48) / 130) * 100}%`,
                    }}
                  >
                    <strong>{stage.name}</strong>

                    <span>
                      {stage.percentage}% · {stage.completed}/{stage.total}
                    </span>
                  </div>

                  {/* Moving stage circle */}
                  <div
                    className="stage-runner"
                    style={{
                      left: `${(position.x / 700) * 100}%`,
                      top: `${(position.y / 130) * 100}%`,
                    }}
                    aria-label={`${stage.name} progress ${stage.percentage}%`}
                  >
                    {stage.shortName === 'DB'
                      ? '▤'
                      : stage.id === 'backend'
                        ? '</>'
                        : '▣'}
                  </div>

                  {/* Destination building */}
                  <button
                    type="button"
                    className={[
                      'stage-station',
                      stage.isActive
                        ? 'stage-station--active'
                        : '',
                      stage.percentage === 100
                        ? 'stage-station--complete'
                        : '',
                    ].filter(Boolean).join(' ')}
                    style={{
                      left: `${(STAGE_INFO[stage.id].endX / 700) * 100}%`,
                      top: `${(STAGE_INFO[stage.id].endY / 130) * 100}%`,
                    }}
                    onClick={() => onToggleStage(stage.id)}
                    aria-pressed={stage.isActive}
                    aria-label={`Select ${stage.name} tasks`}
                    title={`Select ${stage.name} tasks`}
                  >
                    <OfficeBuilding />
                  </button>

                </div>
              );
            })}

          </div>

          {/* Instruction */}
          <p className="stage-route__hint">
            Select a stage station to view its tasks
          </p>

        </section>

        {/* AI and manual task options */}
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

              <span>
                Generate with AI
              </span>
            </button>

            <button
              type="button"
              className="header-option"
              onClick={onAddManual}
            >
              <span className="header-option__icon">
                +
              </span>

              <span>
                Add tasks manually
              </span>
            </button>
          </div>
        )}

      </div>

    </header>
  );
}