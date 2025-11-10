import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      title="Toggle Theme"
      className={`flex items-center justify-center p-2 rounded-lg transition-all duration-300 
        ${
          theme === "dark"
            ? "bg-neutral-700 hover:bg-neutral-800"
            : "bg-neutral-200 hover:bg-neutral-300"
        }`}
    >
      {theme === "dark" ? (
        <Sun
          size={18}
          className="text-neutral-100 transition-transform duration-300 hover:rotate-90"
        />
      ) : (
        <Moon
          size={18}
          className="text-neutral-900 transition-transform duration-300 hover:-rotate-90"
        />
      )}
    </button>
  );
}
