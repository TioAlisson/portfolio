// /hooks/useTheme.tsx - VERSÃO CORRIGIDA

'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

// Esta função só roda no cliente e APENAS UMA VEZ para definir o estado inicial
const getInitialTheme = (): Theme => {
  // Previne erro no servidor, onde `window` não existe
  if (typeof window === 'undefined') {
    return 'light';
  }
  const stored = localStorage.getItem('theme');
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return preferred ? 'dark' : 'light';
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // AQUI ESTÁ A MUDANÇA PRINCIPAL:
  // Usamos a função para calcular o estado inicial ANTES da primeira renderização.
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Este useEffect continua, pois precisa reagir a MUDANÇAS no tema.
  useEffect(() => {
    localStorage.setItem('theme', theme);
    // Lógica mais segura para trocar as classes
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
}