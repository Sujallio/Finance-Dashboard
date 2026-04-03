import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const ThemeToggle = () => {
  const { darkMode, setDarkMode } = useFinance();

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};
