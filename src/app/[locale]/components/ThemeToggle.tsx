'use client'

import { useTheme } from "../hooks/useTheme";

export default function ThemeButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="absolute top-[17.5px] right-20 rounded-full focus:outline-none cursor-pointer"
      aria-label={`Mudar para tema ${theme === 'dark' ? 'claro' : 'escuro'}`}
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
}