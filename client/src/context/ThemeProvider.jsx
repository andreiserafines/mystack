import React, { useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "system");

  // Apply theme on mount and when theme changes
  useEffect(() => {
    const root = document.documentElement;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const activeTheme =
      theme === "system" ? (prefersDark ? "dark" : "light") : theme;

    // Apply theme class to root element
    root.classList.toggle("dark", activeTheme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Toggle theme between dark and light
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
