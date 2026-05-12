"use client";

import { createContext, useContext, useEffect, useRef, useState, useCallback, type ReactNode } from "react";

export type Theme = "cyber-noir" | "glitch-terminal" | "brutalist-tech" | "retro-citypop";

// retro-citypop temporarily disabled (pending polish before prod).
const THEME_ORDER: Theme[] = ["cyber-noir", "glitch-terminal", "brutalist-tech"];

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isRebooting: boolean;
  triggerReboot: (targetTheme: Theme) => void;
  onRebootComplete: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("cyber-noir");
  const [mounted, setMounted] = useState(false);
  const [isRebooting, setIsRebooting] = useState(false);
  const rebootTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("portfolio-theme") as Theme | null;
    if (stored && THEME_ORDER.includes(stored)) {
      setThemeState(stored);
    } else if (stored === "retro-citypop") {
      // Theme disabled — reset cached value so users do not land on it.
      localStorage.setItem("portfolio-theme", "cyber-noir");
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("portfolio-theme", theme);
    }
  }, [theme, mounted]);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
  }, []);

  useEffect(() => {
    return () => {
      if (rebootTimerRef.current !== null) {
        clearTimeout(rebootTimerRef.current);
      }
    };
  }, []);

  const triggerReboot = useCallback((targetTheme: Theme) => {
    if (rebootTimerRef.current !== null) {
      clearTimeout(rebootTimerRef.current);
    }
    // Small delay so the terminal can show its sequence before the overlay
    rebootTimerRef.current = setTimeout(() => {
      rebootTimerRef.current = null;
      setIsRebooting(true);
      setThemeState(targetTheme);
    }, 1200);
  }, []);

  const onRebootComplete = useCallback(() => {
    setIsRebooting(false);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isRebooting, triggerReboot, onRebootComplete }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export { THEME_ORDER };
