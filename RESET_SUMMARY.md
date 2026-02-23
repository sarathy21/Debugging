# CodeQuest - Complete Reset & Rebuild

## ✅ Project Status: FULLY REBUILT & RUNNING

### Application Overview
A React-based coding contest platform where:
- **Students** register and are assigned error-containing C programs to fix
- **Admin** manages questions and tracks submissions
- All data persists via localStorage

---

## 📋 Features Implemented

### Student Flow
1. **Registration Page** (`RegisterView`)
   - Input: Full Name, Register No., Phone
   - Button: "Start Contest" → assigns random question
   - Displays CodeQuest branding with warning about tab switching

2. **Exam View** (`ExamView`)
   - **Left Panel (1/3):** Problem description with error code and expected output
   - **Right Panel (2/3):** Code editor for fixing the error code
     - Top: Code editor (uncontrolled textarea via `Editor.jsx`)
     - Bottom: Console output with "Run" button
   - **Header:** Timer (counts up), Submit button
   - **Anti-cheat:** Alerts if user switches tabs

3. **Result View** (`ResultView`)
   - Shows "Submitted!" confirmation
   - Displays: Name, Time Taken, Question
   - "Return Home" button for next participant

### Admin Flow
1. **Admin Login** (`AdminLoginView`)
   - Password input (default: `admin123`)
   - Back/Login buttons

2. **Admin Dashboard** (`AdminView`)
   - **Question Manager:**
     - Add new questions (Title, Error Code, Expected Output)
     - Delete existing questions
     - Display all questions with expected output preview
   
   - **Submissions Table:**
     - View all participant submissions
     - Columns: Name, Register No, Question, Time, Status (Pass/Fail), Submitted Time
     - Delete individual submissions
     - Submissions show "Pass" if code fixed the error, "Fail" if still has error

---

## 🔧 Technical Stack

| Component | Technology |
|-----------|-----------|
| **Framework** | React 18.2.0 with Hooks |
| **Build Tool** | Vite 5.0.8 |
| **Styling** | Tailwind CSS (via CDN) |
| **Editor** | Custom uncontrolled `Editor.jsx` component |
| **Icons** | Lucide React |
| **Storage** | localStorage (no Firebase dependency) |
| **Port** | http://localhost:5174 |

---

## 📂 Project Structure

```
src/
├── main.jsx              # React app entry point
├── App.jsx              # Main app (all views + handlers) - 385 lines
├── Editor.jsx           # Uncontrolled code editor component
└── firebaseConfig.js    # Firebase config (unused, kept for reference)

index.html              # HTML entry point with Tailwind CDN
vite.config.js         # Vite configuration
package.json           # Dependencies
```

---

## 🎯 Default Questions

### Question 1: Factorial Logic Error
- **Title:** Factorial Logic Error
- **Description:** Fix the loop condition to calculate factorial correctly (5! = 120)
- **Error Code:** Loop condition `i > n` should be `i <= n`
- **Expected Output:** "Factorial of 5 is: 120"

### Question 2: Array Sum Logic Error
- **Title:** Array Sum Logic Error
- **Description:** Fix the sum operation to add all array elements (1+2+3+4+5 = 15)
- **Error Code:** Assignment `sum = arr[i]` should be `sum += arr[i]`
- **Expected Output:** "Sum is: 15"

---

## 🔑 Key State Variables

```javascript
view                  // 'register' | 'exam' | 'result' | 'admin-login' | 'admin'
formData              // { name, registerNo, phone }
questions             // Array of question objects from localStorage
submissions           // Array of submission objects from localStorage
currentQuestion       // Currently displayed question
timer                 // Elapsed seconds during exam
isTestRunning         // True when exam is active
adminPass             // Admin password input value
newQ                  // New question form data { title, errorCode, expectedOutput }
```

---

## 🎮 Core Handlers

### Student-Facing
- **`startContest()`** - Reads registration form, assigns random question, starts timer
- **`handleRun()`** - Checks if code fixed the error (basic comparison)
- **`handleSubmit()`** - Saves submission to localStorage with Pass/Fail status
- **`handleReset()`** - Returns to registration view

### Admin-Facing
- **`addQuestion()`** - Creates new question and saves to localStorage
- **`deleteQuestion(id)`** - Removes question from list
- **`deleteSubmission(id)`** - Removes submission from list

---

## 💾 localStorage Structure

### Questions
```javascript
localStorage.getItem('cq_questions')
// [{ id, title, description, errorCode, expectedOutput }, ...]
```

### Submissions
```javascript
localStorage.getItem('cq_submissions')
// [{ id, name, registerNo, phone, question, time, status, code, timestamp }, ...]
```

---

## 🧪 Testing Checklist

- [ ] Student registration (enter name, reg no, phone)
- [ ] Random question assignment
- [ ] Code editor typing/backspace works smoothly
- [ ] Timer counts up during exam
- [ ] Run button compares code against error code
- [ ] Submit saves to localStorage
- [ ] Admin login with password `admin123`
- [ ] Admin can add new questions
- [ ] Admin can delete questions
- [ ] Admin can view all submissions in table
- [ ] Admin can delete submissions
- [ ] Data persists on page reload

---

## 🚀 Running the App

```bash
cd D:\KAHE\debugging
npm run dev
# Open http://localhost:5174
```

---

## 📝 Notes

- **No Firebase:** App runs entirely with localStorage (no cloud dependencies)
- **Uncontrolled Components:** Inputs use refs to avoid focus-loss bugs
- **Isolated Editor:** `Editor.jsx` prevents parent re-renders from interfering with typing
- **Simple Question Logic:** Checks if submitted code differs from error code (not fully compiled execution)
- **localStorage Persistence:** All data (questions, submissions) persists across page reloads

---

## 🎓 Usage Flow

**For Students:**
1. Open app → Register page
2. Enter details → Click "Start Contest"
3. View problem, fix code in editor
4. Click "Run" to verify fix
5. Click "Submit" when done
6. See confirmation page

**For Admin:**
1. Click "Admin Access" on registration page
2. Enter password: `admin123`
3. Manage questions (add/delete)
4. View submissions table
5. Monitor student progress
6. Delete submissions as needed

---

Last Updated: Fresh rebuild with simplified architecture
