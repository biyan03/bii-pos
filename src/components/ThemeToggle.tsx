'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 relative dark:hover:bg-gray-700"
      aria-label="Toggle theme"
    >
      <FontAwesomeIcon
        icon={theme === 'light' ? faMoon : faSun}
        className="w-6 h-6 text-gray-600 dark:text-gray-300"
      />
    </button>
  );
}