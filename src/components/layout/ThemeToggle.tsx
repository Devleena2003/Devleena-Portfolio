// Light / night theme switch. The initial theme is applied by index.html before first paint.

import { useState } from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const [isNight, setIsNight] = useState(() =>
    document.documentElement.classList.contains("night")
  );

  const toggleTheme = () => {
    const next = !isNight;
    const apply = () => {
      document.documentElement.classList.toggle("night", next);
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", next ? "#150e22" : "#f2f0f7");
    };

    // Cross-fade where the browser supports it
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply);
    else apply();

    setIsNight(next);
    try {
      localStorage.setItem("theme", next ? "night" : "light");
    } catch {
      // storage can be unavailable (private mode); the choice then lasts for this visit
    }
  };

  const Icon = isNight ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Night mode"
      aria-pressed={isNight}
      title={isNight ? "Switch to light mode" : "Switch to night mode"}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-line transition-colors hover:border-fg sm:size-10"
    >
      <Icon className="size-[18px]" aria-hidden />
    </button>
  );
};

export default ThemeToggle;
