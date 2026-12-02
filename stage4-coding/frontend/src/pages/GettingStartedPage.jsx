import { Link } from 'react-router-dom';
import './GettingStartedPage.css';

const STEPS = [
  {
    number: '01',
    title: 'Create your project',
    text: 'Start by creating a project for the application you want to build. Give it a name that helps you recognize it on your dashboard.',
    detail: 'Your project becomes the place where you organize and follow your development work.',
  },
  {
    number: '02',
    title: 'Choose how to start',
    text: 'Choose the setup that fits the way you want to work.',
    detail: 'Fixed Template gives you a ready-made task structure. Empty Project starts with a blank board so you can add your own tasks.',
  },
  {
    number: '03',
    title: 'Plan your tasks',
    text: 'Add tasks yourself or use AI Task Planning to generate a suggested task list based on your project description.',
    detail: 'Review the suggested tasks and make any changes before adding them to your project.',
  },
  {
    number: '04',
    title: 'Work through your board',
    text: 'Use the Kanban board to keep track of each task as you work.',
    detail: 'Move tasks through To Do, In Progress, Testing & Review, and Done as their status changes.',
  },
  {
    number: '05',
    title: 'Track your progress',
    text: 'Return to your dashboard to see your projects and follow their progress.',
    detail: 'Use the board and dashboard together to understand what is complete and what still needs attention.',
  },
];

const STAGES = [
  { number: '01', title: 'Database', description: 'Plan and build the data foundation.' },
  { number: '02', title: 'Backend', description: 'Develop the logic and services.' },
  { number: '03', title: 'Frontend', description: 'Build the interface people use.' },
];

const STATUSES = [
  { title: 'To Do', description: 'Tasks waiting to be started.', tone: 'todo' },
  { title: 'In Progress', description: 'Tasks you are currently working on.', tone: 'progress' },
  { title: 'Testing & Review', description: 'Tasks being checked and reviewed.', tone: 'testing' },
  { title: 'Done', description: 'Tasks that are complete.', tone: 'done' },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export default function GettingStartedPage() {
  return (
    <main className="getting-started">
      <section className="getting-started__hero">
        <div className="getting-started__hero-inner">
          <p className="getting-started__eyebrow">GETTING STARTED</p>
          <h1>
            Your next project,
            <span> one step at a time.</span>
          </h1>
          <p className="getting-started__intro">
            New to DevCompass? Follow this guide to set up your project, organize
            your tasks, and keep track of your progress from one place.
          </p>
          <div className="getting-started__hero-actions">
            <Link to="/dashboard" className="getting-started__button getting-started__button--primary">
              Go to Dashboard <ArrowIcon />
            </Link>
            <a href="#guide" className="getting-started__text-link">
              Explore the guide
            </a>
          </div>
          <div className="getting-started__hero-note">
            <span className="getting-started__note-icon"><CheckIcon /></span>
            <span>Set up your workflow and always know what to work on next.</span>
          </div>
        </div>
        <div className="getting-started__preview" aria-label="Illustration of a project task board">
          <div className="getting-started__preview-top">
            <div>
              <span className="getting-started__preview-caption">YOUR WORKSPACE</span>
              <h2>Recipe App</h2>
            </div>
            <span className="getting-started__preview-avatar">DA</span>
          </div>
          <div className="getting-started__preview-progress">
            <div className="getting-started__progress-label">
              <span>Project progress</span>
              <strong>Keep moving forward</strong>
            </div>
            <div className="getting-started__progress-track"><span /></div>
          </div>
          <div className="getting-started__mini-board">
            <div className="getting-started__mini-column">
              <p>To Do <span>2</span></p>
              <div className="getting-started__mini-task">Design database schema<small>DATABASE</small></div>
              <div className="getting-started__mini-task">Create login page<small>FRONTEND</small></div>
            </div>
            <div className="getting-started__mini-column">
              <p>In Progress <span>1</span></p>
              <div className="getting-started__mini-task">Build API endpoint<small>BACKEND</small></div>
            </div>
            <div className="getting-started__mini-column">
              <p>Done <span>1</span></p>
              <div className="getting-started__mini-task">Set up project<small>DATABASE</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="getting-started__section getting-started__guide" id="guide">
        <div className="getting-started__section-heading">
          <p className="getting-started__eyebrow">YOUR FIRST STEPS</p>
          <h2>From idea to organized work.</h2>
          <p>Follow these steps to get your project moving.</p>
        </div>
        <div className="getting-started__steps">
          {STEPS.map((step) => (
            <article className="getting-started__step" key={step.number}>
              <span className="getting-started__step-number">{step.number}</span>
              <div className="getting-started__step-content">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <div className="getting-started__step-detail">{step.detail}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="getting-started__section getting-started__choice-section">
        <div className="getting-started__section-heading">
          <p className="getting-started__eyebrow">CHOOSE YOUR STARTING POINT</p>
          <h2>Two ways to start a project.</h2>
          <p>Pick the setup that matches how much structure you want from the beginning.</p>
        </div>
        <div className="getting-started__choice-grid">
          <article className="getting-started__choice">
            <span className="getting-started__choice-label">READY-MADE STRUCTURE</span>
            <h3>Fixed Template</h3>
            <p>Start with a prepared set of tasks organized around the main development stages.</p>
            <ul>
              <li><CheckIcon /> Predefined tasks to get started faster</li>
              <li><CheckIcon /> Organized by development stage</li>
              <li><CheckIcon /> A useful starting structure you can follow</li>
            </ul>
          </article>
          <article className="getting-started__choice getting-started__choice--featured">
            <span className="getting-started__choice-label">BUILD YOUR OWN PLAN</span>
            <h3>Empty Project</h3>
            <p>Start with a blank board and shape the task list around your own project.</p>
            <ul>
              <li><CheckIcon /> Add tasks manually</li>
              <li><CheckIcon /> Generate task suggestions with AI</li>
              <li><CheckIcon /> Build a workflow that fits your needs</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="getting-started__section getting-started__workflow-section">
        <div className="getting-started__section-heading">
          <p className="getting-started__eyebrow">UNDERSTAND YOUR WORKFLOW</p>
          <h2>Organize work in clear stages.</h2>
          <p>DevCompass groups development work into three main stages.</p>
        </div>
        <div className="getting-started__stage-grid">
          {STAGES.map((stage) => (
            <article className="getting-started__stage" key={stage.number}>
              <span>{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
        <div className="getting-started__statuses">
          <h3>Track each task by its status</h3>
          <div className="getting-started__status-grid">
            {STATUSES.map((status) => (
              <div className="getting-started__status" key={status.title}>
                <span className={`getting-started__status-dot getting-started__status-dot--${status.tone}`} />
                <div>
                  <strong>{status.title}</strong>
                  <p>{status.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="getting-started__closing">
        <p className="getting-started__eyebrow">READY WHEN YOU ARE</p>
        <h2>Make your next step clear.</h2>
        <p>Create your project and start turning your ideas into manageable tasks.</p>
        <Link to="/dashboard" className="getting-started__button getting-started__button--light">
          Go to Dashboard <ArrowIcon />
        </Link>
      </section>
    </main>
  );
}
