<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/devcompass-logo-light.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/devcompass-logo-dark.svg">
    <img src="assets/devcompass-logo-dark.svg" alt="DevCompass Logo" width="180">
  </picture>
</p>


<p align="center"><b>A Smarter, Simpler Workflow for Junior Developers</b></p>



---

# Stage 5: Project Closure — DevCompass



DevCompass is a clean, low-friction project management workspace built for junior developers. It turns scattered tasks into a clear vision and an interactive Kanban board, from planning all the way to delivery.

## DevCompass Team

- Dana AlQwiafel
- Reema Alshehrani
- Norah Alosaimi

---

## 1. Project Overview

### The Problem
Traditional project management tools overwhelm junior developers with complex configurations and unclear workflows, leading to cognitive overload and decision paralysis. Junior developers keep asking:
- **Where** should I start?
- **What** should I do next?
- **How** does the workflow progress?

### Our Purpose
To bridge the gap between complex enterprise project management tools and junior developers with a clean, low-friction workspace that supports onboarding and reduces repetitive workflow questions.

### Our Solution
DevCompass turns task management into a simplified, developer-focused Kanban workspace with guided workflows and smart assistance.

### Key Features
| Feature | Description |
|---|---|
| **Simplified Kanban** | A focused workflow that helps junior developers know what to work on next. |
| **AI-Powered Assistance** | Smart guidance that helps developers understand tasks and move forward, including AI task generation. |
| **Authentication & Persistence** | Secure access with saved tasks and project progress. |
| **Rich Task Cards** | Task descriptions, self-check checklists, and practical API testing examples. |

### Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | Flask REST API |
| Database | Supabase |
| AI | groq (used on AI-powered task generation) |
| Testing | Playwright (E2E), pytest |

**Architecture:** React → Flask REST API → Supabase

### Development Process
1. **Foundations:** authentication → dashboard and projects → Kanban and roadmap.
2. **UX Improvements:** settings, header and footer, project filter, and UI polish.
3. **AI & Testing:** AI task creation, followed by comprehensive E2E tests.

The project was built in three phases: **Database → Backend → Frontend**, and each team member owned complete features across the stack.

---

## 2. Results Summary

### MVP Core Functionalities (from the Project Charter)
1. **Roadmap** — a zoom-out view of the project stages, goals, steps, and tools.
2. **New Project** — create a new project and start immediately, from a stage template or a blank board.
3. **Dashboard** — view all projects and their progress percentage at a glance.
4. **Kanban Board** — a zoom-in view that organizes tasks as an execution roadmap (To Do, In Progress, Testing, Done).
5. **Task Details & Status** — add tasks, update task status, and view full task details.

### Outcomes vs. Project Charter Objectives
| Charter Objective | Status | Notes |
|---|---|---|
| Solve the problem of tracking work clearly when details are scattered across multiple tools | Achieved | A single workspace with roadmap, dashboard, and Kanban. |
| Deliver all required MVP features | Achieved | All required features were completed (tasks can be added; edit and delete are not included). Only Arabic localization of the site remains. |
| Go beyond the baseline | Exceeded | Added **AI Task Generation**, plus new features and permissions. |
| Quality and reliability | Achieved | Paths and permissions tested, and the live version deployed. |

### Highlights
- We completed all required features; only Arabic localization (تعريب الموقع) remains.
- We added an **AI Task Generation** feature.
- We adjusted the work based on mentor feedback and defined roles such as **QA**.
- We achieved the core path and went beyond it with new features and permissions.
- We tested paths and permissions and **deployed the live version**.


---

## 3. Lessons Learned

### What Went Well and Why
- Having each member work on a complete feature made integration faster and clearer.
- The **Figma** prototype fixed the vision, kept everyone aligned, and reduced distraction.
- Mentor feedback improved quality and organized the fixes.

### Challenges and How We Addressed Them
- **Tight timeline:** the schedule was short for the amount of work, so we prioritized the core MVP path first and added extras afterward.
- **Dividing the work and files:** we had to agree on how to split the codebase and files between members, which pushed us to organize ownership and structure early.
- **Everyone working full-stack:** each member owning a feature across the stack meant managing every track (database, backend, frontend) at once, which was demanding. It was also a great learning experience that we enjoyed.
- **Expanding the idea itself:** the idea started limited to fixed, predefined tasks, then grew to let users add their own tasks and generate tasks with AI. Handling that growth taught us to adapt the design and scope as the project evolved.

### How We Can Improve in Future Projects
- Estimate implementation time more accurately to avoid schedule jams.
- Organize merging to reduce conflicts between branches.
- Leave more room to test features before the presentation date.

---

## 4. Team Retrospective Highlights

- **What worked well as a team:**
  - Feature ownership across the stack, with each member responsible for a complete feature.
  - A shared Figma prototype as a single source of truth for the design.
  - Acting on mentor feedback quickly.
- **Challenges we faced and how they were resolved:**
  - Limited time, dividing files between members, the pressure of everyone working full-stack, and the idea expanding from fixed tasks to user-added and AI-generated tasks.
  - We resolved them by organizing ownership early, prioritizing the core MVP path, and learning from each other. We came out of it having learned a lot and enjoyed the process.
- **How we can improve collaboration in the future:**
  - Clearer time estimates, better branch and merge organization, and earlier testing.

---

## 5. Known Limitations

- Tasks can currently be **added** only. **Edit task** and **Delete task** are not implemented in this MVP.
- The site is not yet localized to Arabic.

---

## 6. Future Plans

- Add **edit** and **delete** task functionality.
- Wider adoption among beginner developers and university students.
- Further development of the AI capabilities.
- Arabic support and localization.

---

## 7. Deliverables and Links
| Deliverable | Link |
|---|---|
| Presentation Slide Deck | [View Slides](https://drive.google.com/file/d/1HVu7TtmnU73sIpdpL78VaovR3w1x-mLt/view?usp=sharing) |
| Live MVP | [DevCompass Live](https://kanbandoc.vercel.app/) |
| GitHub Repository | [GitHub](https://github.com/dsa1r/kanbandoc) |
| Demo Video | [Watch on Google Drive](https://drive.google.com/file/d/1SRcqiMIVNXQgvWYjB3xhKc-M9gFdlhC_/view?usp=sharing) |
| Project Poster | [View Poster](https://drive.google.com/file/d/1dVWnxrfvSXEvF2lG2bM521BqNM2RC9Au/view?usp=sharing) |
