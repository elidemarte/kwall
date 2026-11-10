"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Makes every Motion animation respect the visitor's "reduce motion" system setting. */
export function MotionSettings({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
