"use client";

import type React from "react";

// The saved choice is applied before first paint by the script in layout.tsx.
export default function ThemeToggle() {
  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
    } catch {} // storage blocked: the choice lasts until reload

    const apply = () => {
      root.dataset.theme = next;
    };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) return apply();
    // the new theme opens as a circle from the button
    const box = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--wipe-x", `${box.left + box.width / 2}px`);
    root.style.setProperty("--wipe-y", `${box.top + box.height / 2}px`);
    document.startViewTransition(apply);
  }

  return (
    <button
      type="button"
      className="icon-btn"
      aria-label="Switch between light and dark"
      onClick={toggle}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle
          cx="10"
          cy="10"
          r="7.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" />
      </svg>
    </button>
  );
}
