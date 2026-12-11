"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export  function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface-raised"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? <Sun /> : <Moon />}
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}