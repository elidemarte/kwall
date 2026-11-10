"use client";

import { useSyncExternalStore } from "react";
import { CONTENT_AS_OF } from "@/data/events";

const subscribe = () => () => {};
const pad = (n: number) => String(n).padStart(2, "0");

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Today's date as "YYYY-MM-DD" in the visitor's time zone.
 * The server-rendered HTML uses CONTENT_AS_OF; the browser corrects it on hydration.
 */
export function useToday() {
  return useSyncExternalStore(subscribe, localToday, () => CONTENT_AS_OF);
}
