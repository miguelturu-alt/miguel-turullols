"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme") as Theme | null;
    const initial = stored ?? "light";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "light" ? "dark" : "light";

    // View Transitions API with clip-path reveal
    if (document.startViewTransition) {
      document.startViewTransition(() => {
        document.documentElement.classList.toggle("dark", next === "dark");
        setTheme(next);
        localStorage.setItem("theme", next);
      });

      // Animate the transition: dark slides down, light slides up
      const clipFrom =
        next === "dark"
          ? "inset(0 0 100% 0)" // reveal downward
          : "inset(100% 0 0 0)"; // reveal upward

      requestAnimationFrame(() => {
        document.documentElement.animate(
          { clipPath: [clipFrom, "inset(0)"] },
          {
            pseudoElement: "::view-transition-new(root)",
            duration: 600,
          }
        );
      });
    } else {
      // Fallback for browsers without View Transitions
      document.documentElement.classList.toggle("dark", next === "dark");
      setTheme(next);
      localStorage.setItem("theme", next);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
