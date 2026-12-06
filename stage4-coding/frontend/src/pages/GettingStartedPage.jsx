import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './GettingStartedPage.css';

const SECTIONS = [
  { id: 'first-steps', label: 'First steps' },
  { id: 'starting-point', label: 'Starting point' },
  { id: 'phases', label: 'Phases' },
  { id: 'workflow', label: 'Workflow' },
];

const STEPS = [
  {
    title: 'Create your project',
    text: 'Start by creating a project for the application you want to build. Give it a name that helps you recognize it on your dashboard.',
    detail: 'Your project becomes the place where you organize and follow your development work.',
  },
  {
    title: 'Choose how to start',
    text: 'Choose the setup that fits the way you want to work.',
    detail: 'Fixed Template gives you a ready-made task structure. Empty Project starts with a blank board so you can add your own tasks.',
  },
  {
    title: 'Plan your tasks',
    text: 'Add tasks yourself or use AI Task Planning to generate a suggested task list based on your project description.',
    detail: 'Review the suggested tasks and make any changes before adding them to your project.',
  },
  {
    title: 'Work through your board',
    text: 'Use the Kanban board to keep track of each task as you work.',
    detail: 'Move tasks through To Do, In Progress, Testing & Review, and Done as their status changes.',
  },
  {
    title: 'Track your progress',
    text: 'Return to your dashboard to see your projects and follow their progress.',
    detail: 'Use the board and dashboard together to understand what is complete and what still needs attention.',
  },
];

const OPTIONS = [
  {
    label: 'Ready-made structure',
    title: 'Fixed Template',
    text: 'Start with a prepared set of tasks organized around the main development stages.',
    points: [
      'Predefined tasks to get started faster',
      'Organized by development stage',
      'A useful starting structure you can follow',
    ],
  },
  {
    label: 'Build your own plan',
    title: 'Empty Project',
    text: 'Start with a blank board and shape the task list around your own project.',
    points: [
      'Add tasks manually',
      'Generate task suggestions with AI',
      'Build a workflow that fits your needs',
    ],
  },
];

const PHASES = [
  { title: 'Database', text: 'Plan and build the data foundation.' },
  { title: 'Backend', text: 'Develop the logic and services.' },
  { title: 'Frontend', text: 'Build the interface people use.' },
];

const STATUSES = [
  { title: 'To Do', text: 'Tasks waiting to be started.' },
  { title: 'In Progress', text: 'Tasks you are currently working on.' },
  { title: 'Testing & Review', text: 'Tasks being checked and reviewed.' },
  { title: 'Done', text: 'Tasks that are complete.' },
];

export default function GettingStartedPage() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );

    SECTIONS.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="guide">
      <div className="guide__layout">
        <nav className="guide__toc" aria-label="On this page">
          <p className="guide__toc-title">On this page</p>
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`guide__toc-link ${activeId === section.id ? 'guide__toc-link--active' : ''}`}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <article className="guide__content">
          <p className="guide__crumb">Guide / Getting started</p>
          <h1 className="guide__title">Getting started</h1>
          <p className="guide__meta">
            New to DevCompass? Follow this guide to set up your project, organize your tasks, and keep track of
            your progress from one place.
          </p>

          <section id="first-steps" className="guide__section">
            <p className="guide__label">Your first steps</p>
            <h2 className="guide__heading">From idea to organized work.</h2>
            <p className="guide__lead">Follow these steps to get your project moving.</p>
            <ol className="guide__timeline">
              {STEPS.map((step, index) => (
                <li key={step.title} className="guide__step">
                  <span className="guide__step-number">{index + 1}</span>
                  <h3 className="guide__step-title">{step.title}</h3>
                  <p className="guide__step-text">{step.text}</p>
                  <p className="guide__step-detail">{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="starting-point" className="guide__section">
            <p className="guide__label">Choose your starting point</p>
            <h2 className="guide__heading">Two ways to start a project.</h2>
            <p className="guide__lead">Pick the setup that matches how much structure you want from the beginning.</p>
            <div className="guide__grid guide__grid--two">
              {OPTIONS.map((option) => (
                <div key={option.title} className="guide__card">
                  <span className="guide__card-eyebrow">{option.label}</span>
                  <h3 className="guide__card-title">{option.title}</h3>
                  <p className="guide__card-text">{option.text}</p>
                  <ul className="guide__points">
                    {option.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="phases" className="guide__section">
            <p className="guide__label">Understand your phases</p>
            <h2 className="guide__heading">Organize work in clear stages.</h2>
            <p className="guide__lead">DevCompass groups development work into three main stages.</p>
            <div className="guide__grid guide__grid--three">
              {PHASES.map((phase, index) => (
                <div key={phase.title} className="guide__card">
                  <span className="guide__card-eyebrow">Phase {index + 1}</span>
                  <h3 className="guide__card-title">{phase.title}</h3>
                  <p className="guide__card-text">{phase.text}</p>
                </div>
              ))}
            </div>

            <div className="guide__example">
              <div className="guide__task">
                <span className="guide__task-tag">DB</span>
                <h3 className="guide__task-title">Design Database Schema</h3>
                <p className="guide__task-text">
                  Define the tables, columns, and relationships your app needs before writing any code.
                </p>
              </div>
              <p className="guide__example-note">
                <strong>Every task has a description.</strong> Open any task to see what it means and what to do,
                so you always know where to start.
              </p>
            </div>
          </section>

          <section id="workflow" className="guide__section">
            <p className="guide__label">Understand your workflow</p>
            <h2 className="guide__heading">Track each task by its status.</h2>
            <ol className="guide__flow">
              {STATUSES.map((status, index) => (
                <li key={status.title} className="guide__flow-item">
                  <span className="guide__flow-number">{String(index + 1).padStart(2, '0')}</span>
                  <strong className="guide__flow-title">{status.title}</strong>
                  <p className="guide__flow-text">{status.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <Link to="/dashboard" className="guide__next">
            <span>
              <span className="guide__next-label">Ready when you are</span>
              <span className="guide__next-title">Make your next step clear.</span>
            </span>
            <span className="guide__next-button">Go to Dashboard →</span>
          </Link>
        </article>
      </div>
    </main>
  );
}