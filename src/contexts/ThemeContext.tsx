'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  isLoaded: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Helper function to safely access localStorage
const getStoredTheme = (): Theme | null => {
  if (typeof window === 'undefined') return null;
  
  try {
    const stored = localStorage.getItem('theme');
    return stored === 'dark' || stored === 'light' ? stored : null;
  } catch (error) {
    console.warn('Unable to access localStorage:', error);
    return null;
  }
};

// Helper function to safely set localStorage
const setStoredTheme = (theme: Theme): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem('theme', theme);
  } catch (error) {
    console.warn('Unable to save theme to localStorage:', error);
  }
};

// Helper function to get system preference
const getSystemPreference = (): Theme => {
  if (typeof window === 'undefined') return 'light';
  
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch (error) {
    console.warn('Unable to detect system theme preference:', error);
    return 'light';
  }
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize theme on client side only
  useEffect(() => {
    const initializeTheme = () => {
      const storedTheme = getStoredTheme();
      const systemPreference = getSystemPreference();
      const initialTheme = storedTheme || systemPreference;
      
      setTheme(initialTheme);
      setIsLoaded(true);
      
      // Apply theme immediately to prevent flash
      applyThemeToDocument(initialTheme);
    };

    initializeTheme();

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      // Only update if no theme is stored (user hasn't manually set preference)
      const storedTheme = getStoredTheme();
      if (!storedTheme) {
        const newTheme = e.matches ? 'dark' : 'light';
        setTheme(newTheme);
        applyThemeToDocument(newTheme);
      }
    };

    try {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
      return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    } catch (error) {
      console.warn('Unable to listen for system theme changes:', error);
    }
  }, []);

  // Apply theme to document
  const applyThemeToDocument = (newTheme: Theme) => {
    if (typeof document === 'undefined') return;
    
    console.log('Applying theme to document:', newTheme);
    
    try {
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
        console.log('Added dark class to document');
      } else {
        document.documentElement.classList.remove('dark');
        console.log('Removed dark class from document');
      }
    } catch (error) {
      console.warn('Unable to apply theme to document:', error);
    }
  };

  // Update theme and persist to localStorage
  useEffect(() => {
    if (!isLoaded) return; // Don't persist during initial load
    
    applyThemeToDocument(theme);
    setStoredTheme(theme);
  }, [theme, isLoaded]);

  const toggleTheme = () => {
    console.log('Theme toggle called, current theme:', theme);
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      console.log('Setting theme to:', newTheme);
      return newTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isLoaded }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}