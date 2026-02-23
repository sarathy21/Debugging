import React from 'react';
import { Code, Shield, Zap, Bug, Trophy } from 'lucide-react';
import StudentForm from '../components/StudentForm.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';

export default function Register({ formData, setFormData, onStart, onAdmin }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-[#0f0f23] dark:to-gray-900 flex items-center justify-center p-4 transition-colors duration-300">
      {/* Theme toggle - top right */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl dark:shadow-2xl p-8 border border-gray-200 dark:border-gray-700/50 transition-colors duration-300">
          <div className="text-center mb-8">
            <div className="relative inline-flex">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-600/30">
                <Bug className="text-white w-10 h-10" />
              </div>
              <div className="absolute -top-1 -right-1 bg-yellow-500 w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                <Zap size={14} className="text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">CodeQuest</h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg">Debug &amp; Fix Challenge</p>
            <div className="mt-4 flex justify-center gap-6 text-xs text-gray-400 dark:text-gray-500">
              <div className="flex items-center gap-1"><Code size={14} /> Fix Bugs</div>
              <div className="flex items-center gap-1"><Trophy size={14} /> Win Prizes</div>
              <div className="flex items-center gap-1"><Shield size={14} /> Proctored</div>
            </div>
          </div>

          <StudentForm formData={formData} setFormData={setFormData} onStart={onStart} />

          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700/50 text-center">
            <button onClick={onAdmin} className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition flex items-center gap-1 mx-auto">
              <Shield size={12} /> Admin Access
            </button>
          </div>
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600">KAHE Debugging Event &bull; 10 Questions &bull; Timed Challenge</p>
        </div>
      </div>
    </div>
  );
}
