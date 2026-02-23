import React, { forwardRef, useEffect, useState } from 'react';
import Editor from '../Editor.jsx';
import Timer from '../components/Timer.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { AlertTriangle, Send, Play, Lightbulb, ChevronDown, ChevronUp, Bug, Loader2 } from 'lucide-react';

const DifficultyBadge = ({ difficulty }) => {
  const colors = {
    Easy: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-500/20 dark:text-green-400 dark:border-green-500/30',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-yellow-500/20 dark:text-yellow-400 dark:border-yellow-500/30',
    Hard: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/30'
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${colors[difficulty] || colors.Easy}`}>
      {difficulty}
    </span>
  );
};

const Exam = forwardRef(({ formData, question, timer, timeLimit, onRun, onSubmit, consoleOutput, isCompiling }, ref) => {
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (question && ref?.current?.setValue) {
      ref.current.setValue(question.errorCode || '');
    }
  }, [question, ref]);

  return (
    <div className="h-screen bg-slate-100 dark:bg-[#0a0a1a] flex flex-col overflow-hidden transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 px-5 py-3 flex justify-between items-center flex-shrink-0 shadow-sm transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Bug size={20} className="text-white" />
          </div>
          <div>
            <div className="text-gray-900 dark:text-white font-bold text-lg leading-tight">CodeQuest</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{formData.name} &bull; {formData.registerNo}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Timer seconds={timer} limit={timeLimit} />
          <button
            onClick={onRun}
            disabled={isCompiling}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 text-sm transition shadow-sm shadow-blue-600/20"
          >
            {isCompiling ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
            {isCompiling ? 'Compiling...' : 'Run'}
          </button>
          <button
            onClick={onSubmit}
            disabled={isCompiling}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg font-bold flex items-center gap-2 text-sm transition shadow-sm shadow-green-600/20"
          >
            <Send size={16} /> Submit
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Problem panel */}
        <div className="w-[380px] bg-white dark:bg-gray-900/80 flex flex-col overflow-hidden border-r border-gray-200 dark:border-gray-700/50 flex-shrink-0 transition-colors duration-300">
          <div className="p-5 overflow-y-auto flex-1">
            <div className="flex items-center gap-2 mb-3">
              <DifficultyBadge difficulty={question?.difficulty} />
              <span className="text-gray-400 dark:text-gray-500 text-xs font-mono">#{question?.id}</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{question?.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">{question?.description}</p>

            {/* Warning */}
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/30 rounded-lg p-3 mb-5">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold text-sm mb-1">
                <AlertTriangle size={16} /> Anti-Cheat Active
              </div>
              <p className="text-xs text-red-500 dark:text-red-300/80">Tab switching will immediately reset your test. Stay focused!</p>
            </div>

            {/* Expected Output */}
            <div className="bg-gray-50 dark:bg-gray-800/60 rounded-lg p-4 mb-4 border border-gray-200 dark:border-gray-700/50 transition-colors duration-300">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Expected Output (Visible Test)</h3>
              <code className="text-green-600 dark:text-green-400 font-mono text-sm">{question?.expectedOutput}</code>
            </div>

            {/* Hidden test cases notice */}
            {question?.testCases && question.testCases.some(tc => tc.hidden) && (
              <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-500/30 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-bold text-sm mb-1">
                  <span>🔒</span> Hidden Test Cases Active
                </div>
                <p className="text-xs text-purple-600 dark:text-purple-300/80">
                  This question has {question.testCases.filter(tc => tc.hidden).length} hidden test(s). Your code will be tested with extra inputs not shown here. Hardcoding the visible output will not pass!
                </p>
              </div>
            )}

            {/* Hint toggle */}
            {question?.hint && (
              <button
                onClick={() => setShowHint(!showHint)}
                className="w-full flex items-center justify-between bg-amber-50 dark:bg-yellow-900/10 border border-amber-200 dark:border-yellow-500/20 rounded-lg p-3 text-amber-700 dark:text-yellow-400 text-sm hover:bg-amber-100 dark:hover:bg-yellow-900/20 transition"
              >
                <div className="flex items-center gap-2">
                  <Lightbulb size={16} />
                  <span className="font-semibold">{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </div>
                {showHint ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            )}
            {showHint && question?.hint && (
              <div className="mt-2 bg-amber-50 dark:bg-yellow-900/10 border border-amber-100 dark:border-yellow-500/10 rounded-lg p-3">
                <p className="text-amber-800 dark:text-yellow-200/80 text-sm">{question.hint}</p>
              </div>
            )}
          </div>
        </div>

        {/* Editor + Console */}
        <div className="flex-1 flex flex-col min-w-0">
          <Editor ref={ref} className="flex-1" />

          {/* Console */}
          <div className="h-48 bg-gray-900 dark:bg-[#0d1117] border-t border-gray-300 dark:border-gray-700/50 flex flex-col flex-shrink-0">
            <div className="bg-gray-800 px-4 py-2 flex justify-between items-center text-xs text-gray-400 border-b border-gray-700/30">
              <span className="font-semibold uppercase tracking-wider">Console Output</span>
              {isCompiling && <span className="text-blue-400 animate-pulse">● Compiling...</span>}
            </div>
            <div className="p-4 font-mono text-sm overflow-auto flex-1">
              {consoleOutput ? (
                <pre className={`whitespace-pre-wrap ${
                  consoleOutput.includes('[PASS]')
                    ? 'text-green-400'
                    : consoleOutput.includes('[FAIL]') || consoleOutput.includes('ERROR]') || consoleOutput.includes('error')
                    ? 'text-red-400'
                    : 'text-gray-300'
                }`}>
                  {consoleOutput}
                </pre>
              ) : (
                <span className="text-gray-500 italic">Click "Run" to compile and test your fix...</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

Exam.displayName = 'Exam';
export default Exam;
