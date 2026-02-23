import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../ThemeContext.jsx';

export default function ThemeToggle({ className = '' }) {
  const { dark, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`relative p-2 rounded-lg transition-all duration-300 ${
        dark
          ? 'bg-gray-700 hover:bg-gray-600 text-yellow-400 hover:text-yellow-300'
          : 'bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800'
      } ${className}`}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
