# CodeQuest - Debug & Fix Challenge

A React-based coding contest platform for college debugging events. Students fix intentionally buggy C programs while racing against the clock, and admins manage questions and track submissions via a full-featured dashboard.

## Features

### Student Side
- **Registration** with validation (Name, Register No, Phone)
- **Random Question Assignment** from a pool of 10 C debugging challenges
- **Code Editor** with line numbers, tab support, and dark theme
- **Smart Validation** using pattern matching (bugPatterns/fixPatterns)
- **Real-time Timer** with configurable 15-minute time limit and auto-submit
- **Dynamic Console Output** showing pass/fail results when running code
- **Anti-Cheat Protection**: tab switch detection, right-click disabled, dev tools blocked
- **One Attempt Per Student** enforced via register number tracking

### Admin Side
- **Password-protected Admin Panel** (default: `admin123`)
- **Dashboard Overview** with stats: total submissions, pass rate, average time
- **Question Management**: add/delete questions with difficulty, hints, bug/fix patterns
- **Submission Tracking** with search, filter by status, and CSV export
- **Leaderboard** showing top performers ranked by completion time
- **Expandable Question Details** to review code, patterns, and hints

### Technical
- **Pattern-Based Validation**: validates fixes using `bugPatterns` (must be removed) and `fixPatterns` (must be present)
- **localStorage Persistence**: all data persists across sessions, no backend needed
- **10 Default Questions** covering factorial, arrays, strings, Fibonacci, primes, and more
- **Tailwind CSS** via CDN for modern dark theme UI
- **Lucide React** icons throughout

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start dev server:**
   ```bash
   npm run dev
   ```

3. **Open:** http://localhost:5174

## Usage

### Student Workflow
1. Enter Name, Register Number, and Phone on the registration page
2. Click "Start Contest" to receive a random debugging challenge
3. Read the problem description and expected output in the left panel
4. Fix the buggy C code in the editor (line numbers + tab support)
5. Click "Run" to test your fix and see results in the console
6. Click "Submit" when ready (confirmation required)
7. View your result with Pass/Fail status

### Admin Workflow
1. Click "Admin Access" from the registration page
2. Enter password: `admin123`
3. **Overview Tab**: View stats and top 5 performers
4. **Questions Tab**: Add new questions with all fields (difficulty, hints, patterns) or delete existing ones
5. **Submissions Tab**: Search/filter submissions, export to CSV, view details, or delete
6. **Leaderboard Tab**: View all passed submissions ranked by time

## Project Structure

```
src/
├── main.jsx                  # React entry point
├── App.jsx                   # Main app with routing, validation, timer, anti-cheat
├── Editor.jsx                # Code editor with line numbers + tab support
├── firebaseConfig.js         # Firebase config (placeholder)
├── QuestionManager.jsx       # Legacy question manager (unused)
├── data/
│   └── defaultQuestions.js   # 10 default C debugging questions
├── components/
│   ├── StudentForm.jsx       # Registration form with validation
│   ├── SubmissionTable.jsx   # Sortable table with search, filter, CSV export
│   ├── StudentDetailModal.jsx # Detailed submission view modal
│   └── Timer.jsx             # Timer with limit display and warnings
└── pages/
    ├── Register.jsx          # Student registration page
    ├── Exam.jsx              # Exam view with editor + console
    ├── Result.jsx            # Submission result with Pass/Fail
    ├── AdminLogin.jsx        # Admin password entry
    └── AdminDashboard.jsx    # Full admin panel with tabs
```

## How Validation Works

Each question defines:
- `bugPatterns`: strings that represent the bug (e.g., `["i > n"]`)
- `fixPatterns`: strings that indicate a correct fix (e.g., `["i <= n", "i<=n"]`)

A submission **passes** when:
1. None of the `bugPatterns` are found in the code (bug was removed)
2. At least one `fixPattern` is found in the code (correct fix applied)

Whitespace is normalized before matching for flexibility.

## Technologies

- **React 18** - UI framework
- **Vite 5** - Build tool
- **Tailwind CSS** - Styling (CDN)
- **Lucide React** - Icons
- **localStorage** - Data persistence

For future Firebase integration, update `src/firebaseConfig.js` with your Firebase credentials.

## 📝 Notes

- All data is stored in browser's localStorage
- Data persists across page reloads
- Password for admin: `admin123`
- Questions must have unique titles
- Timer counts up from 0:00

## 🎯 Next Steps

- Add more sample questions in the admin panel
- Customize expected outputs based on your requirements
- Modify the dark theme colors in component classNames
- Add export/import functionality for backup/restore

## Usage

- Participants register and start the contest.
- They are presented with a C code snippet with a bug to fix.
- Clicking "Run Code" simulates compilation and checks the logic.
- Submissions are saved to Firestore.
- Admins can view the leaderboard via the admin login (password: admin123).

## Technologies

- React
- Firebase (Auth, Firestore)
- Vite
- Lucide React (icons)
- Tailwind CSS (via CDN in index.html - add if needed)