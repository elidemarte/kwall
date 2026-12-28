"use client";

import { useSyncExternalStore } from "react";
import { CONTENT_AS_OF } from "@/data/events";

/** Re-checks the date at each local midnight, and when a sleeping or background tab is shown again. */
function subscribe(onChange: () => void) {
  let timer: number;
  const schedule = () => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    timer = window.setTimeout(() => {
      onChange();
      schedule();
    }, midnight.getTime() - now.getTime());
  };
  schedule();
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Today's date as "YYYY-MM-DD" in the visitor's time zone, kept current while the page is open.
 * The server-rendered HTML uses CONTENT_AS_OF; the browser corrects it on hydration.
 */
export function useToday() {
  return useSyncExternalStore(subscribe, localToday, () => CONTENT_AS_OF);
}
