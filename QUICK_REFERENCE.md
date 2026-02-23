# CodeQuest - Quick Reference

## 🎯 Current Status
✅ **Fully rebuilt and running** at `http://localhost:5174`

## 🔗 Access Points

### Student Entry
- **URL:** http://localhost:5174
- **Entry:** Registration page → Enter Name, Register No, Phone → Start Contest

### Admin Panel
- **URL:** http://localhost:5174
- **Entry:** Click "Admin Access" → Enter password `admin123` → Manage questions & view submissions

## 📊 Data Locations

### Questions (localStorage)
```javascript
// Key: 'cq_questions'
// Each question: { id, title, description, errorCode, expectedOutput }

// Add questions in Admin Panel → "Manage Questions" section
```

### Submissions (localStorage)
```javascript
// Key: 'cq_submissions'
// Each submission: { id, name, registerNo, phone, question, time, status, code, timestamp }

// View submissions in Admin Panel → "Submissions" table
// Status is: 'Pass' (code fixed error) or 'Fail' (code still has error)
```

## 🎮 Key Features

| Feature | Location | How to Use |
|---------|----------|-----------|
| **Register** | Home page | Fill 3 fields, click "Start Contest" |
| **Code Editor** | Exam page | Type/paste C code, click "Run" to test |
| **Timer** | Exam header | Counts up automatically |
| **Submit** | Exam header | Save submission when done |
| **Add Questions** | Admin → Manage Questions | Fill form and click "Add" |
| **Delete Questions** | Admin → Manage Questions | Click "Delete" on any question |
| **View Submissions** | Admin → Submissions table | See all student attempts |
| **Delete Submission** | Admin → Submissions table | Click "Delete" on any row |

## 🔐 Admin Password
```
admin123
```

## ⚙️ Handlers & Logic

### Pass/Fail Logic
- **Status = Pass:** Submitted code is DIFFERENT from the error code (fixed it)
- **Status = Fail:** Submitted code is SAME as the error code (didn't fix it)

### Question Structure
```javascript
{
  id: unique_id,
  title: "Question name",
  description: "What needs fixing",
  errorCode: "Buggy C code here",
  expectedOutput: "What it should print"
}
```

## 🔄 Complete Workflow Example

### Student Side
1. Open http://localhost:5174
2. Enter: "John Doe", "9100001", "9876543210"
3. Click "Start Contest"
4. See "Factorial Logic Error" question
5. See buggy code with `i > n` condition
6. Edit code: change `i > n` to `i <= n`
7. Click "Run" 
8. Click "Submit"
9. See confirmation page

### Admin Side
1. From registration page, click "Admin Access"
2. Enter: `admin123`
3. Click "Login"
4. See admin dashboard with:
   - Manage Questions section (2 default questions)
   - Submissions table (with John Doe's entry showing "Pass")
5. Can add new question:
   - Title: "Palindrome Checker"
   - Error Code: [buggy palindrome code]
   - Expected Output: "Yes" or "No"
   - Click "Add"
6. Can delete John's submission if needed

## 🛠️ Running Commands

```bash
# From D:\KAHE\debugging directory:

# Install dependencies (first time only)
npm install

# Run dev server
npm run dev

# Output will show:
# ➜  Local:   http://localhost:5174/
```

## 📋 Files Modified

- `src/App.jsx` - **385 lines** - Main app with all views and handlers
- `src/Editor.jsx` - Uncontrolled code editor (unchanged)
- `README.md` - Updated with new setup instructions
- `RESET_SUMMARY.md` - This reset documentation

## ⚠️ Important Notes

1. **localStorage Only:** No Firebase needed, all data in browser storage
2. **Uncontrolled Inputs:** Registration inputs use refs (not state) to avoid focus loss
3. **Uncontrolled Editor:** Code editor is completely isolated to prevent parent re-renders
4. **Simple Pass/Fail:** Just compares if code changed from error code (not full compilation)
5. **Anti-Cheat:** Warns if user switches tabs during exam

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | Vite automatically tries port 5174, 5175, etc. Check console output |
| Data lost on reload | Check localStorage in DevTools → Application → localStorage → cq_questions/cq_submissions |
| Admin password wrong | Default is `admin123` (case-sensitive) |
| Code editor not saving | Click "Submit" button in exam header |
| Questions not appearing in submissions | Check if admin assigned the question correctly |

## 🚀 Next Enhancements (Optional)

- [ ] Add more sample questions
- [ ] Implement actual C code compilation (not just string comparison)
- [ ] Add leaderboard (fastest times)
- [ ] Export submissions as CSV
- [ ] User session tracking
- [ ] Add difficulty levels to questions
- [ ] Implement user hints system

---

**Last Updated:** After complete architectural reset
**Status:** ✅ All systems operational
**Running on:** http://localhost:5174
