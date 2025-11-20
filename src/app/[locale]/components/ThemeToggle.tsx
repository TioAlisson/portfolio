'use client';

import { useState, useEffect } from 'react';
import { useTheme } from "../hooks/useTheme";

export default function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const isDark = theme === 'dark';
  const nextThemeLabel = isDark ? 'Light Mode' : 'Dark Mode';
  const icon = isDark ? '⚪' : '⚫';
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; 
  }
  return (
    <button
      onClick={toggleTheme}
      className="rounded-full focus:outline-none cursor-pointer p-2 group" 
      aria-label={`Mudar para tema ${theme === 'dark' ? 'claro' : 'escuro'}`}
    >
       <div className="relative flex items-center justify-center">
        <span className="text-xl">{icon}</span>
        <p className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 
        text-xs top-0 -mt-2 -ms-26 text-reverse bg-primary/90 py-1.5 px-4 rounded-2xl"
        >
          {nextThemeLabel}
        </p>
      </div>
    </button>
  );
}