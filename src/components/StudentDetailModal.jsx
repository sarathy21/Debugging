import React from 'react';
import { X, Clock, User, Hash, HelpCircle, CheckCircle, XCircle } from 'lucide-react';

export default function StudentDetailModal({ open, onClose, submission }) {
  if (!open || !submission) return null;
  const isPassed = submission.status === 'Pass';
  const formatTime = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`;

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-3xl border border-gray-200 dark:border-gray-700 shadow-2xl max-h-[90vh] overflow-y-auto transition-colors duration-300" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-900 z-10">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isPassed ? 'bg-green-100 dark:bg-green-500/20' : 'bg-red-100 dark:bg-red-500/20'}`}>
              {isPassed ? <CheckCircle size={24} className="text-green-600 dark:text-green-400" /> : <XCircle size={24} className="text-red-600 dark:text-red-400" />}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Submission Details</h3>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                isPassed
                  ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400'
                  : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'
              }`}>{submission.status}</span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { Icon: User, label: 'Student', value: submission.name },
              { Icon: Hash, label: 'Register No', value: submission.registerNo, mono: true },
              { Icon: HelpCircle, label: 'Question', value: submission.question },
              { Icon: Clock, label: 'Time Taken', value: formatTime(submission.time), mono: true },
            ].map(({ Icon, label, value, mono }) => (
              <div key={label} className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-1"><Icon size={12} /> {label}</div>
                <div className={`text-gray-900 dark:text-white font-medium ${mono ? 'font-mono' : ''}`}>{value}</div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-300 mb-2 uppercase tracking-wider">Submitted Code</h4>
            <pre className="bg-[#16213e] p-4 rounded-lg text-sm overflow-auto max-h-64 border border-gray-200 dark:border-gray-700 text-gray-200 font-mono leading-relaxed">{submission.code}</pre>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="text-sm font-semibold text-gray-400 mb-2">Student Output</h4>
              <code className={`text-sm font-mono ${isPassed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>{submission.output || '(no output)'}</code>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/30 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <h4 className="text-sm font-semibold text-gray-400 mb-2">Expected Output</h4>
              <code className="text-sm font-mono text-green-600 dark:text-green-400">{submission.expectedOutput || '—'}</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
