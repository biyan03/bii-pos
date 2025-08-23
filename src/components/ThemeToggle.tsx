'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useState } from 'react';

export default function ThemeToggle() {
  const { theme, toggleTheme, isLoaded } = useTheme();
  const [isToggling, setIsToggling] = useState(false);
  
  const handleToggle = () => {
    console.log('ThemeToggle clicked, isToggling:', isToggling, 'isLoaded:', isLoaded);
    
    if (isToggling || !isLoaded) {
      console.log('Toggle blocked - isToggling:', isToggling, 'isLoaded:', isLoaded);
      return;
    }
    
    console.log('Proceeding with theme toggle');
    setIsToggling(true);
    toggleTheme();
    
    // Reset toggling state after animation
    setTimeout(() => {
      setIsToggling(false);
    }, 300);
  };

  // Show loading spinner during initial load
  if (!isLoaded) {
    return (
      <div className="p-2 rounded-full opacity-50 cursor-wait">
        <FontAwesomeIcon
          icon={faSpinner}
          className="w-5 h-5 text-gray-400 animate-spin"
        />
      </div>
    );
  }
  
  return (
    <button
      onClick={handleToggle}
      disabled={isToggling}
      className="group relative p-2 hover:bg-gray-100 rounded-full transition-all duration-300 hover:scale-110 disabled:cursor-wait dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      {/* Background circle animation */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 dark:from-blue-400 dark:to-purple-500" />
      
      {/* Icon container with rotation animation */}
      <div className={`relative transform transition-all duration-300 ${
        isToggling ? 'rotate-180 scale-75' : 'rotate-0 scale-100'
      }`}>
        <FontAwesomeIcon
          icon={theme === 'light' ? faMoon : faSun}
          className={`w-5 h-5 transition-all duration-300 ${
            theme === 'light' 
              ? 'text-gray-600 hover:text-blue-600 dark:text-gray-300' 
              : 'text-yellow-500 hover:text-yellow-600 dark:text-yellow-400'
          } ${
            isToggling ? 'opacity-50' : 'opacity-100'
          }`}
        />
      </div>
      
      {/* Ripple effect on click */}
      <div className="absolute inset-0 rounded-full opacity-0 group-active:opacity-30 bg-current transition-opacity duration-150" />
      
      {/* Tooltip */}
      <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none dark:bg-gray-100 dark:text-gray-900">
        {theme === 'light' ? 'Dark mode' : 'Light mode'}
      </span>
    </button>
  );
}