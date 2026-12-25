import React from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ isDark, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`shrink-0 p-2.5 rounded-2xl bg-white dark:bg-[#241C17] border border-[#E6DACB] dark:border-[#3A2E26] text-[#6F5E52] dark:text-[#E2C29E] hover:border-[#CBB8A3] dark:hover:border-[#574539] hover:text-[#231A15] dark:hover:text-[#F8EFE5] transition-colors shadow-[0_1px_2px_rgba(35,26,21,0.03)] cursor-pointer ${className}`}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
