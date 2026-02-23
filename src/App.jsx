import React, { useState, useEffect, useRef, useCallback } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from './firebaseConfig.js';
import DEFAULT_QUESTIONS from './data/defaultQuestions.js';
import Register from './pages/Register.jsx';
import Exam from './pages/Exam.jsx';
import Result from './pages/Result.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

// Time limit in seconds (15 minutes default)
const TIME_LIMIT = 900;

// Execute C code via Godbolt (Compiler Explorer) API - free, no key required
async function executeCode(code, stdin = '') {
  const res = await fetch('https://godbolt.org/api/compiler/cg141/compile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      source: code,
      options: {
        userArguments: '',
        executeParameters: { args: '', stdin },
        compilerOptions: { executorRequest: true },
        filters: { execute: true },
        tools: [],
        libraries: [],
      },
    }),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  const build = data.buildResult || {};
  const joinLines = (arr) => (arr || []).map(l => l.text).join('\n');
  return {
    compile: { code: build.code ?? 0, stderr: joinLines(build.stderr) },
    run: { code: data.code ?? 0, stdout: joinLines(data.stdout), stderr: joinLines(data.stderr) },
  };
}

// Run all test cases for a question (visible + hidden), returns { compileError, results }
async function runAllTestCases(code, question) {
  // Normalize: if question has testCases use them, else fall back to single visible test
  const testCases = (question.testCases && question.testCases.length > 0)
    ? question.testCases
    : [{ input: '', expectedOutput: question.expectedOutput, hidden: false }];

  // Compile check using first test case
  const firstRaw = await executeCode(code, testCases[0].input || '');
  const firstCompile = firstRaw.compile || {};
  if (firstCompile.code !== 0 || (firstCompile.stderr && firstCompile.stderr.trim())) {
    return { compileError: firstCompile.stderr || 'Compilation failed', results: [] };
  }

  // Run all test cases in parallel (already compiled, each call re-runs quickly)
  const rawResults = await Promise.all(
    testCases.map((tc, i) => i === 0 ? Promise.resolve(firstRaw) : executeCode(code, tc.input || ''))
  );

  const results = testCases.map((tc, i) => {
    const run = rawResults[i].run || {};
    const actualOutput = (run.stdout || '').trim();
    const runtimeError = run.code !== 0 ? (run.stderr || run.stdout || 'Runtime error') : null;
    return {
      ...tc,
      actualOutput,
      passed: !runtimeError && outputMatches(actualOutput, tc.expectedOutput),
      runtimeError,
    };
  });

  return { compileError: null, results };
}

// Compare actual output to expected (trim + normalize newlines)
function outputMatches(actual, expected) {
  if (!expected) return false;
  return actual.trim().replace(/\r\n/g, '\n') === expected.trim().replace(/\r\n/g, '\n');
}

// Validate code against bug/fix patterns (supports multiple bugs per question)
function validatePatterns(code, question) {
  if (!question.bugPatterns || !question.fixPatterns) return true; // Skip if patterns not defined
  
  // Check that ALL bugPatterns are removed (none should exist in code)
  const hasBug = question.bugPatterns.some(pattern => code.includes(pattern));
  if (hasBug) return false; // Student still has buggy code
  
  // Check that AT LEAST ONE fixPattern exists (handles multiple valid fixes)
  const hasAtLeastOneFix = question.fixPatterns.some(pattern => code.includes(pattern));
  return hasAtLeastOneFix;
}

export default function App() {
  const [view, setView] = useState('register');
  const [formData, setFormData] = useState({ name: '', registerNo: '', phone: '' });
  const [questions, setQuestions] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [timer, setTimer] = useState(0);
  const [isTestRunning, setIsTestRunning] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [consoleOutput, setConsoleOutput] = useState('');
  const [lastSubmitStatus, setLastSubmitStatus] = useState('');
  const [isCompiling, setIsCompiling] = useState(false);
  // Cache last run result: { code, passed, actualOutput }
  const lastRunResult = useRef(null);

  const editorRef = useRef(null);
  const timerRef = useRef(null);

  // Load questions from localStorage
  useEffect(() => {
    const savedQ = localStorage.getItem('cq_questions');
    if (savedQ) {
      try { setQuestions(JSON.parse(savedQ)); } catch { setQuestions(DEFAULT_QUESTIONS); }
    } else {
      setQuestions(DEFAULT_QUESTIONS);
    }
  }, []);

  // Real-time submissions listener from Firestore (shared across all devices)
  useEffect(() => {
    const q = query(collection(db, 'submissions'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const subs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSubmissions(subs);
    }, (error) => {
      console.error('Firestore error:', error);
    });
    return () => unsubscribe();
  }, []);

  // Timer
  useEffect(() => {
    if (isTestRunning) {
      timerRef.current = setInterval(() => {
        setTimer(t => {
          const next = t + 1;
          // Auto-submit on time limit
          if (next >= TIME_LIMIT) {
            handleAutoSubmit();
          }
          return next;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isTestRunning]);

  // Anti-cheat: tab visibility
  useEffect(() => {
    const onVis = () => {
      if (document.hidden && isTestRunning && view === 'exam') {
        alert('TAB SWITCH DETECTED! Your test has been reset as a penalty.');
        resetToRegister();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [isTestRunning, view]);

  // Anti-cheat: prevent right-click and dev tools shortcuts during exam
  useEffect(() => {
    if (view !== 'exam') return;
    const preventContext = (e) => e.preventDefault();
    const preventKeys = (e) => {
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C'))) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', preventContext);
    document.addEventListener('keydown', preventKeys);
    return () => {
      document.removeEventListener('contextmenu', preventContext);
      document.removeEventListener('keydown', preventKeys);
    };
  }, [view]);

  const startContest = useCallback(() => {
    const { name, registerNo, phone } = formData;
    if (!name.trim() || !registerNo.trim() || !phone.trim()) return alert('All fields are mandatory');
    if (localStorage.getItem(`cq_attempted_${registerNo}`)) return alert('You have already attempted the test with this register number.');

    if (questions.length === 0) return alert('No questions available. Contact the admin.');
    const q = questions[Math.floor(Math.random() * questions.length)];
    setCurrentQuestion(q);
    setTimer(0);
    setConsoleOutput('');
    setIsTestRunning(true);
    setView('exam');
  }, [formData, questions]);

  const handleRun = useCallback(async () => {
    if (!currentQuestion || isCompiling) return;
    const code = editorRef.current?.getValue?.() || '';

    if (!code.trim()) {
      setConsoleOutput('> Error: No code to run.');
      return;
    }

    setIsCompiling(true);
    setConsoleOutput('> Compiling...\n> Please wait...');
    lastRunResult.current = null;

    try {
      const { compileError, results } = await runAllTestCases(code, currentQuestion);

      if (compileError) {
        setConsoleOutput(`> Compiling... FAILED\n\n[COMPILATION ERROR]\n${compileError.trim()}`);
        lastRunResult.current = { code, passed: false, actualOutput: '' };
        return;
      }

      const patternsPassed = validatePatterns(code, currentQuestion);
      const allTestsPassed = results.every(r => r.passed);
      const passed = allTestsPassed && patternsPassed;
      const firstVisible = results.find(r => !r.hidden);
      lastRunResult.current = { code, passed, actualOutput: firstVisible?.actualOutput || '' };

      // Build console output
      let output = '> Compiling... OK\n> Running tests...\n\n';
      let visibleIdx = 0, hiddenIdx = 0;

      results.forEach(r => {
        if (!r.hidden) {
          visibleIdx++;
          const label = `Test ${visibleIdx}`.padEnd(14);
          output += `${label}: Input    = ${r.input !== undefined && r.input !== '' ? JSON.stringify(r.input) : '(none)'}\n`;
          output += `${' '.repeat(16)}Expected = ${r.expectedOutput}\n`;
          output += `${' '.repeat(16)}Got      = ${r.actualOutput || '(empty)'}\n`;
          output += `${' '.repeat(16)}${r.runtimeError ? `✗ RUNTIME ERROR: ${r.runtimeError}` : r.passed ? '✓ PASS' : '✗ FAIL'}\n\n`;
        } else {
          hiddenIdx++;
          const label = `Hidden Test ${hiddenIdx}`.padEnd(14);
          output += `${label}: [inputs hidden]\n`;
          output += `${' '.repeat(16)}${r.runtimeError ? '✗ RUNTIME ERROR' : r.passed ? '✓ PASS' : '✗ FAIL'}\n\n`;
        }
      });

      const passCount = results.filter(r => r.passed).length;
      if (passed) {
        output += `[PASS] ${passCount}/${results.length} tests passed! Click "Submit" to record your solution.`;
      } else {
        output += `[FAIL] ${passCount}/${results.length} tests passed.`;
        if (!patternsPassed) output += ' Code still contains bugs or missing fixes.';
        output += ' Fix the logic and try again.';
      }

      setConsoleOutput(output);
    } catch (err) {
      setConsoleOutput(`> Error: Could not reach the compiler service.\n${err.message}\n\nCheck your internet connection and try again.`);
      lastRunResult.current = null;
    } finally {
      setIsCompiling(false);
    }
  }, [currentQuestion, isCompiling]);

  const recordSubmission = useCallback((passed, actualOutput, isAutoSubmit) => {
    const code = editorRef.current?.getValue?.() || '';
    const status = passed ? 'Pass' : 'Fail';
    const sub = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      ...formData,
      question: currentQuestion.title,
      questionId: currentQuestion.id,
      difficulty: currentQuestion.difficulty,
      time: timer,
      status,
      code,
      output: actualOutput || '',
      expectedOutput: currentQuestion.expectedOutput,
      autoSubmitted: isAutoSubmit,
      timestamp: new Date().toISOString()
    };
    // Save to Firestore (shared database - visible on all devices)
    addDoc(collection(db, 'submissions'), sub).catch(err => console.error('Failed to save submission:', err));
    localStorage.setItem(`cq_attempted_${formData.registerNo}`, '1');
    setIsTestRunning(false);
    setIsCompiling(false);
    setLastSubmitStatus(status);
    setView('result');
  }, [currentQuestion, formData, timer]);

  const doSubmit = useCallback(async (isAutoSubmit = false) => {
    if (!currentQuestion) return;
    const code = editorRef.current?.getValue?.() || '';

    // If last run was for this exact code, reuse result
    if (lastRunResult.current && lastRunResult.current.code === code) {
      recordSubmission(lastRunResult.current.passed, lastRunResult.current.actualOutput, isAutoSubmit);
      return;
    }

    // Otherwise compile & run all test cases to get authoritative result
    setIsCompiling(true);
    setConsoleOutput('> Compiling for submission...\n> Please wait...');
    try {
      const { compileError, results } = await runAllTestCases(code, currentQuestion);
      if (compileError) { recordSubmission(false, '', isAutoSubmit); return; }
      const allTestsPassed = results.every(r => r.passed);
      const patternsPassed = validatePatterns(code, currentQuestion);
      const passed = allTestsPassed && patternsPassed;
      const firstVisible = results.find(r => !r.hidden);
      recordSubmission(passed, firstVisible?.actualOutput || '', isAutoSubmit);
    } catch {
      recordSubmission(false, '', isAutoSubmit);
    }
  }, [currentQuestion, recordSubmission]);

  const handleSubmit = useCallback(() => {
    if (!confirm('Are you sure you want to submit? This action cannot be undone.')) return;
    doSubmit(false);
  }, [doSubmit]);

  const handleAutoSubmit = useCallback(() => {
    doSubmit(true);
  }, [doSubmit]);

  const resetToRegister = useCallback(() => {
    setIsTestRunning(false);
    setIsCompiling(false);
    setFormData({ name: '', registerNo: '', phone: '' });
    setTimer(0);
    setCurrentQuestion(null);
    setConsoleOutput('');
    setLastSubmitStatus('');
    lastRunResult.current = null;
    if (editorRef.current?.setValue) editorRef.current.setValue('');
    setView('register');
  }, []);

  const handleAdminLogin = useCallback(() => {
    if (adminPass === 'admin123') setView('admin');
    else alert('Incorrect password');
  }, [adminPass]);

  return (
    <>
      {view === 'register' && (
        <Register formData={formData} setFormData={setFormData} onStart={startContest} onAdmin={() => setView('admin-login')} />
      )}

      {view === 'exam' && (
        <Exam
          ref={editorRef}
          formData={formData}
          question={currentQuestion}
          timer={timer}
          timeLimit={TIME_LIMIT}
          onRun={handleRun}
          onSubmit={handleSubmit}
          consoleOutput={consoleOutput}
          isCompiling={isCompiling}
        />
      )}

      {view === 'result' && (
        <Result formData={formData} time={timer} question={currentQuestion} status={lastSubmitStatus} onReturn={resetToRegister} />
      )}

      {view === 'admin-login' && (
        <AdminLogin adminPass={adminPass} setAdminPass={setAdminPass} onBack={() => setView('register')} onLogin={handleAdminLogin} />
      )}

      {view === 'admin' && (
        <AdminDashboard
          questions={questions}
          setQuestions={setQuestions}
          submissions={submissions}
          setSubmissions={setSubmissions}
          onLogout={() => { setAdminPass(''); setView('register'); }}
        />
      )}
    </>
  );
}