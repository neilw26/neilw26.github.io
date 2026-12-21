import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "./ThemeIcons";
import { PAPER, currentSeason } from "../season";

/** Keeps the mobile browser's toolbar color in step with the page. */
function applyTheme(theme: "light" | "dark") {
  document.documentElement.setAttribute("data-theme", theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", PAPER[currentSeason()][theme]);
}

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState<boolean>(true);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      saved = null;
    }
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const light = saved ? saved === "light" : !prefersDark;
    applyTheme(light ? "light" : "dark");
    setIsLight(light);
  }, []);

  const toggleTheme = () => {
    const next = isLight ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable, theme still switches for this visit */
    }
    setIsLight(!isLight);
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      title={isLight ? "Lights off" : "Lights on"}
    >
      {isLight ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}
