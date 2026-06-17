"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeController() {
  const [theme, setTheme] = useState<string>("emerald");
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    if (stored) {
      setTheme(stored);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "abyss" : "emerald");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "emerald" ? "abyss" : "emerald";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  if (!mounted) {
    return (
      <button
        className="btn btn-ghost btn-circle opacity-50 cursor-wait"
        aria-label="Loading theme toggler"
        disabled
      >
        <span className="w-5 h-5 rounded-full bg-base-content/20 animate-pulse"></span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle"
      aria-label="Toggle theme"
    >
      {theme === "emerald" ? (
        <Moon className="h-5 w-5 text-neutral-content transition-colors duration-200" style={{ color: 'oklch(var(--nc))' }} />
      ) : (
        <Sun className="h-5 w-5 text-yellow-400 transition-colors duration-200" />
      )}
    </button>
  );
}
