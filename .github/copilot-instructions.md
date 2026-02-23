# CodeQuest - Debug & Fix Challenge

## Project Overview
A React + Vite web application for college debugging events. Students fix buggy C programs against a timer. Admins manage questions and track submissions.

## Tech Stack
- React 18 with Vite 5
- Tailwind CSS (CDN)
- Lucide React (icons)
- localStorage (persistence)

## Project Structure
- `src/App.jsx` - Main app: state management, validation, timer, anti-cheat
- `src/Editor.jsx` - Code editor with line numbers + tab support
- `src/data/defaultQuestions.js` - 10 C debugging questions with bugPatterns/fixPatterns
- `src/pages/` - Register, Exam, Result, AdminLogin, AdminDashboard
- `src/components/` - StudentForm, SubmissionTable, StudentDetailModal, Timer

## Key Concepts
- **Pattern Validation**: Each question has `bugPatterns` (must be removed) and `fixPatterns` (must be present) for smart pass/fail detection
- **Anti-Cheat**: Tab switch resets test, right-click disabled, dev tools blocked
- **Time Limit**: 15 minutes (900s) with auto-submit
- **One Attempt**: Students can only attempt once per register number

## Commands
- `npm run dev` - Start dev server (port 5174)
- `npm run build` - Production build
- `npm run preview` - Preview production build

## Admin Access
- Default password: `admin123`
- Dashboard has 4 tabs: Overview, Questions, Submissions, Leaderboard