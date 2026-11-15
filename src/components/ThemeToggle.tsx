"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY, type Mode } from "@/lib/themes";

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("dark");

  // Pick up the mode the head script already applied
  useEffect(() => {
    setMode(document.documentElement.classList.contains("theme-light") ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Mode = mode === "dark" ? "light" : "dark";
    const cl = document.documentElement.classList;
    cl.remove("theme-dark", "theme-light");
    cl.add(`theme-${next}`);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
    setMode(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={mode === "dark" ? "Light mode" : "Dark mode"}
      className="grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 bg-tgc/60 transition hover:scale-105"
    >
      {mode === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}