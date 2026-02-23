# CodeQuest — Tech Stack

## Overview
CodeQuest is a client-side React web app (built with Vite) used for college “debug & fix” C-programming events. It runs fully in the browser for UI/state, and uses an external compile/execute API for running C code.

## Frontend
- **React**: React 18 (functional components + hooks)
- **Routing / Pages**: Simple view switching via React state (no React Router)
- **Language**: JavaScript (ESM) + JSX

## Build & Tooling
- **Vite**: Vite 5 for dev server, bundling, and production builds
- **ESLint**: Configured for linting (see `npm run lint`)

## UI / Styling
- **Tailwind CSS**: Loaded via CDN in `index.html` (no Tailwind build pipeline)
- **Icons**: `lucide-react`
- **Theme**: Light/Dark mode via a small theme context and a toggle component

## Persistence / Data
- **Storage**: `localStorage` for persistence
  - Questions: `cq_questions`
  - Submissions: `cq_submissions`
  - One-attempt enforcement: `cq_attempted_<registerNo>`

## Code Editor
- **Custom editor**: `src/Editor.jsx`
  - Line numbers
  - Tab support
  - Uncontrolled component (value stored internally; App reads via ref)

## Code Execution (C Compiler/Runner)
- **Service**: Godbolt / Compiler Explorer API
  - Endpoint used by the app: `https://godbolt.org/api/compiler/cg141/compile`
  - Compiler target: GCC (the `cg141` compiler on Compiler Explorer)
- **Inputs**:
  - Supports stdin (for hidden/visible test cases)
- **Outputs**:
  - Compilation errors displayed as `[COMPILATION ERROR]`
  - Runtime errors displayed as `[RUNTIME ERROR]`

## Question Validation
Validation is based on a combination of:
- **Output matching**: Normalizes newlines and trims output
- **Pattern validation** (optional per question):
  - `bugPatterns`: strings that must NOT appear in the submitted code
  - `fixPatterns`: strings where at least one must appear in the submitted code
- **Test cases** (optional per question):
  - `testCases`: array of `{ input, expectedOutput, hidden }`
  - Hidden tests show pass/fail only in the console

## Anti-Cheat / Exam Controls
- **Tab switching reset**
- **Right-click disabled**
- **Key-combo blocking** for common devtools shortcuts
- **Timer**:
  - Default time limit: 15 minutes (900s)
  - Auto-submit on timeout

## Admin Features
- Admin login (default password in code/docs): `admin123`
- Admin dashboard tabs:
  - Overview
  - Questions (manage question set)
  - Submissions (review/export/delete)
  - Leaderboard

## Dependencies (from `package.json`)
- Runtime:
  - `react`, `react-dom`
  - `lucide-react`
  - `firebase` (present in dependencies; not required for the current localStorage-based architecture)
- Dev:
  - `vite`, `@vitejs/plugin-react`
  - `eslint` + React plugins

## Running & Building
- Dev server: `npm run dev`
- Production build: `npm run build`
- Preview build: `npm run preview`

## Notes / Constraints
- Because code compilation/execution is done via a third-party API, the app requires **internet access** for “Run/Submit”.
- If you want an offline / intranet-only deployment, the compiler service must be self-hosted and the API URL in `src/App.jsx` updated accordingly.
