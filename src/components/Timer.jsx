import React from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

export default function Timer({ seconds, limit }) {
  const mm = Math.floor(seconds / 60).toString().padStart(2, '0');
  const ss = (seconds % 60).toString().padStart(2, '0');
  const isWarning = limit && seconds > limit * 0.8;
  const isOvertime = limit && seconds >= limit;
  const remaining = limit ? Math.max(limit - seconds, 0) : null;
  const rmm = remaining !== null ? Math.floor(remaining / 60).toString().padStart(2, '0') : null;
  const rss = remaining !== null ? (remaining % 60).toString().padStart(2, '0') : null;

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm font-bold transition-all ${
      isOvertime
        ? 'bg-red-100 text-red-700 border border-red-300 animate-pulse dark:bg-red-600/30 dark:text-red-300 dark:border-red-500'
        : isWarning
        ? 'bg-amber-100 text-amber-700 border border-amber-300 dark:bg-yellow-600/30 dark:text-yellow-300 dark:border-yellow-500'
        : 'bg-gray-100 text-gray-700 border border-gray-200 dark:bg-gray-700/80 dark:text-green-300 dark:border-gray-600'
    }`}>
      {isOvertime ? <AlertTriangle size={16} /> : <Clock size={16} />}
      <span>{mm}:{ss}</span>
      {remaining !== null && (
        <span className="text-xs opacity-60 ml-1">({rmm}:{rss} left)</span>
      )}
    </div>
  );
}
