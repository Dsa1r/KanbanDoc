import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import BoardHeader from '../components/BoardHeader.jsx';
import NextUpBanner from '../components/NextUpBanner.jsx';
import KanbanColumn from '../components/KanbanColumn.jsx';
import TaskDrawer from '../components/TaskDrawer.jsx';
import AddTaskModal from '../components/AddTaskModal.jsx';
import AiWizardModal from '../components/AiWizardModal.jsx';

import {
  BOARD_COLUMNS,
  STAGES,
  mockBoard,
} from '../data/mockBoard.js';

import {
  getBoard,
  getTaskPhase,
  updateTaskStatus,
} from '../services/boardService.js';

import '../styles/kanban.css';

export default function KanbanPage() {
  const { projectId } = useParams();

  const token = localStorage.getItem('access_token');

  const [project, setProject] = useState(
    projectId ? null : mockBoard.project
  );

  const [tasks, setTasks] = useState(
    projectId ? [] : mockBoard.tasks
  );

  const [canMoveToDone, setCanMoveToDone] = useState(true);

  const [isLoading, setIsLoading] = useState(Boolean(projectId));
  const [error, setError] = useState('');

  const [activeStages, setActiveStages] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const [showAddTask, setShowAddTask] = useState(false);
  const [showAiWizard, setShowAiWizard] = useState(false);

  // Reload board from server
  function reloadBoard() {
    if (!projectId) return Promise.resolve();

    return getBoard(projectId)
      .then((board) => {
        setProject(board.project);
        setTasks(board.tasks);
        setCanMoveToDone(board.canMoveToDone);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  // Load board
  useEffect(() => {
    if (!projectId) return undefined;

    let ignore = false;

    getBoard(projectId)
      .then((board) => {
        if (ignore) return;

        setProject(board.project);
        setTasks(board.tasks);
        setCanMoveToDone(board.canMoveToDone);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [projectId]);

  // Board calculations
  const readOnly = Boolean(project?.isCompleted);

  const templateId = project?.templateId ?? project?.template_id;

  const showTaskOptions =
    Boolean(projectId) && !readOnly && templateId === 0;

  // Overall progress: ALL project tasks
  const doneCount = tasks.filter(
    (task) => task.status === 'done'
  ).length;

  const progress = tasks.length > 0
    ? Math.round((doneCount / tasks.length) * 100)
    : 0;

  // Independent progress for each stage
  const stageProgress = Object.fromEntries(
    STAGES.map((stage) => {
      const stageTasks = tasks.filter(
        (task) => task.stage === stage.id
      );

      const completed = stageTasks.filter(
        (task) => task.status === 'done'
      ).length;

      const total = stageTasks.length;

      return [
        stage.id,
        {
          completed,
          total,
          percentage: total > 0
            ? Math.round((completed / total) * 100)
            : 0,
        },
      ];
    })
  );

  const nextTask = tasks.find(
    (task) => task.status === 'todo'
  );

  const selectedTask = tasks.find(
    (task) => task.id === selectedTaskId
  );

  // Filter tasks by stage
  const visibleTasks =
    activeStages.length === 0
      ? tasks
      : tasks.filter((task) =>
          activeStages.includes(task.stage)
        );

  function toggleStage(stageId) {
    setActiveStages((prevStages) =>
      prevStages.includes(stageId)
        ? prevStages.filter((id) => id !== stageId)
        : [...prevStages, stageId]
    );
  }

  // Move task between columns
  async function handleMoveTask(taskId, newStatus) {
    const task = tasks.find(
      (item) => item.id === taskId
    );

    if (!task || task.status === newStatus || readOnly) {
      return;
    }

    if (newStatus === 'done' && !canMoveToDone) {
      setError(
        'Only QA or the project owner can move tasks to Done.'
      );
      return;
    }

    const oldStatus = task.status;

    const setStatus = (status) => {
      setTasks((prev) =>
        prev.map((item) =>
          item.id === taskId
            ? { ...item, status }
            : item
        )
      );
    };

    setStatus(newStatus);
    setError('');

    if (!projectId) return;

    try {
      await updateTaskStatus(taskId, newStatus);
    } catch (err) {
      setStatus(oldStatus);
      setError(err.message);
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="compass-loader">
          <svg viewBox="0 0 100 100" className="compass-icon">
            <circle
              cx="50"
              cy="50"
              r="43"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="3"
            />

            <text
              x="50"
              y="17"
              textAnchor="middle"
              className="compass-direction"
            >
              N
            </text>

            <text
              x="50"
              y="91"
              textAnchor="middle"
              className="compass-direction"
            >
              S
            </text>

            <text
              x="12"
              y="54"
              textAnchor="middle"
              className="compass-direction"
            >
              W
            </text>

            <text
              x="88"
              y="54"
              textAnchor="middle"
              className="compass-direction"
            >
              E
            </text>

            <g className="compass-needle">
              <path
                d="M50 25 L59 50 L50 45 L41 50 Z"
                fill="#E04444"
              />
              <path
                d="M50 75 L59 50 L50 55 L41 50 Z"
                fill="#9CA3AF"
              />
            </g>

            <circle
              cx="50"
              cy="50"
              r="4"
              fill="#374151"
            />
          </svg>
        </div>

        <p className="loading-text">Loading board…</p>
      </div>
    );
  }

  // Project not found
  if (!project) {
    return (
      <p
        className="kanban-status kanban-status--error"
        role="alert"
      >
        {error || 'Board not found.'}
      </p>
    );
  }

  return (
    <div className="kanban-page">

      <BoardHeader
        projectName={project.name}
        description={project.description}
        progress={progress}
        stages={STAGES}
        tasks={tasks}
        stageProgress={stageProgress}
        activeStages={activeStages}
        onToggleStage={toggleStage}
        backTo={projectId ? '/dashboard' : null}
        showTaskOptions={showTaskOptions}
        onAiGenerate={() => setShowAiWizard(true)}
        onAddManual={() => setShowAddTask(true)}
      />

      <main className="kanban">

        {error && (
          <p
            className="kanban-status kanban-status--error"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Next Task */}
        {nextTask && (
          <NextUpBanner
            task={nextTask}
            onOpen={(task) => setSelectedTaskId(task.id)}
          />
        )}

        {/* Kanban Columns */}
        <div className="kanban__columns">
          {BOARD_COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              tasks={visibleTasks.filter(
                (task) => task.status === column.id
              )}
              selectedTaskId={selectedTaskId}
              onOpenTask={(task) =>
                setSelectedTaskId(task.id)
              }
              onMoveTask={
                readOnly ? undefined : handleMoveTask
              }
              acceptsDrop={
                column.id !== 'done' || canMoveToDone
              }
            />
          ))}
        </div>

      </main>

      {/* Manual: Add Task modal */}
      {showAddTask && (
        <AddTaskModal
          projectId={projectId}
          stage=""
          token={token}
          onClose={() => setShowAddTask(false)}
          onTaskCreated={reloadBoard}
        />
      )}

      {/* AI Wizard */}
      {showAiWizard && (
        <AiWizardModal
          projectId={projectId}
          onClose={() => setShowAiWizard(false)}
          onGenerated={reloadBoard}
        />
      )}

      {/* Task Details Drawer */}
      {selectedTask && (
        <TaskDrawer
          task={selectedTask}
          columns={BOARD_COLUMNS}
          onChangeStatus={
            readOnly ? undefined : handleMoveTask
          }
          loadPhase={
            projectId ? getTaskPhase : undefined
          }
          onClose={() => setSelectedTaskId(null)}
        />
      )}

    </div>
  );
}