'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'hireflow-theme-prefs';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('graphite');
  const [mode, setMode] = useState('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.theme) setTheme(parsed.theme);
        if (parsed.mode) setMode(parsed.mode);
        return;
      } catch (e) {
        console.error("Failed to parse theme preferences", e);
      }
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setMode(prefersDark ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.mode = mode;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, mode }));
  }, [theme, mode, mounted]);

  const toggleMode = () => setMode((c) => (c === 'dark' ? 'light' : 'dark'));

  const value = useMemo(
    () => ({ theme, mode, setTheme, setMode, toggleMode }),
    [theme, mode]
  );

  // Prevent flash of unstyled content if possible, though standard Next.js might still flash without advanced SSR script
  if (!mounted) {
    return <div style={{ visibility: 'hidden', height: '100vh' }} />;
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
