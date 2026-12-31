import { useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.style.colorScheme === "dark" ||
    (!document.documentElement.style.colorScheme &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.style.colorScheme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("cloudstudy-theme", theme);
    } catch {
      // Storage may be disabled in private browsing.
    }
  }

  return (
    <button className="themeToggle" type="button" onClick={toggle}
      aria-label="Dark mode" aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {dark ? <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </> : <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />}
      </svg>
    </button>
  );
}
