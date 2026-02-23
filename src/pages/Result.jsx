import React from 'react';
import { CheckCircle, XCircle, Clock, ArrowLeft, Trophy } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle.jsx';

export default function Result({ formData, time, question, status, onReturn }) {
  const formatTime = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`;
  const isPassed = status === 'Pass';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-[#0f0f23] dark:to-gray-900 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="fixed top-4 right-4 z-50"><ThemeToggle /></div>
      <div className="bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl dark:shadow-2xl p-8 w-full max-w-lg border border-gray-200 dark:border-gray-700/50 text-center transition-colors duration-300">
        {/* Status Icon */}
        <div className="mb-6 flex justify-center">
          <div className={`p-5 rounded-full ${isPassed ? 'bg-green-100 dark:bg-green-500/10' : 'bg-red-100 dark:bg-red-500/10'}`}>
            {isPassed ? (
              <CheckCircle className="w-20 h-20 text-green-500" />
            ) : (
              <XCircle className="w-20 h-20 text-red-500" />
            )}
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
          {isPassed ? 'Challenge Passed!' : 'Submitted!'}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-2">Your code has been recorded successfully.</p>
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-8 ${
          isPassed
            ? 'bg-green-100 text-green-700 border border-green-200 dark:bg-green-500/20 dark:text-green-400 dark:border-green-500/30'
            : 'bg-red-100 text-red-700 border border-red-200 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/30'
        }`}>
          {isPassed ? <Trophy size={16} /> : <XCircle size={16} />}
          {isPassed ? 'PASS' : 'FAIL'}
        </div>

        {/* Details */}
        <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-6 mb-8 space-y-4 text-left border border-gray-200 dark:border-gray-700/30 transition-colors duration-300">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-400 text-sm">Student</span>
            <span className="text-gray-900 dark:text-white font-medium">{formData.name}</span>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700/30" />
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-400 text-sm">Register No</span>
            <span className="text-gray-900 dark:text-white font-mono">{formData.registerNo}</span>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700/30" />
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-400 text-sm">Question</span>
            <span className="text-gray-900 dark:text-white">{question?.title}</span>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700/30" />
          <div className="flex justify-between items-center">
            <span className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1"><Clock size={14} /> Time Taken</span>
            <span className="text-gray-900 dark:text-white font-mono text-lg font-bold">{formatTime(time)}</span>
          </div>
        </div>

        <button onClick={onReturn} className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2">
          <ArrowLeft size={18} /> Return Home
        </button>
      </div>
    </div>
  );
}
