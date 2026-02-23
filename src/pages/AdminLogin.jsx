import React from 'react';
import { Lock, ArrowLeft, Shield } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle.jsx';

export default function AdminLogin({ adminPass, setAdminPass, onBack, onLogin }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-[#0f0f23] dark:to-gray-900 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="fixed top-4 right-4 z-50"><ThemeToggle /></div>
      <div className="bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 w-full max-w-sm border border-gray-200 dark:border-gray-700/50 text-center shadow-xl dark:shadow-2xl transition-colors duration-300">
        <div className="bg-blue-100 dark:bg-blue-600/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-2xl text-gray-900 dark:text-white font-bold mb-2">Admin Panel</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Enter admin password to continue</p>
        <input
          type="password"
          value={adminPass}
          onChange={(e) => setAdminPass(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white p-3 rounded-lg mb-4 border border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition"
          placeholder="Password"
          autoFocus
        />
        <div className="flex gap-3">
          <button onClick={onBack} className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-white py-2.5 rounded-lg transition flex items-center justify-center gap-2">
            <ArrowLeft size={16} /> Back
          </button>
          <button onClick={onLogin} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg transition font-semibold flex items-center justify-center gap-2">
            <Lock size={16} /> Login
          </button>
        </div>
      </div>
    </div>
  );
}
