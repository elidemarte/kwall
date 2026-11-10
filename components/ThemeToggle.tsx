"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Light/dark switch. The current theme lives in the `dark` class on <html>
 * (set before paint by the inline script in app/layout.tsx), so this button
 * needs no React state: CSS shows the right icon.
 */
export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* private mode: the choice just won't persist */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="inline-flex size-10 items-center justify-center border border-line text-ink transition-colors hover:border-ink"
    >
      <Moon aria-hidden className="size-4 dark:hidden" />
      <Sun aria-hidden className="hidden size-4 dark:block" />
    </button>
  );
}
