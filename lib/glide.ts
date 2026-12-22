import { animate } from "motion/react";

/** Keeps long trips readable and short ones brisk (seconds). */
const durationFor = (distance: number) => Math.min(1.5, 0.6 + distance / 5000);

let stopCurrent: (() => void) | undefined;

/**
 * Scrolls the page to an element (or to the top, for `null`) with an eased glide.
 * The browser's own smooth scroll covers any distance in about half a second,
 * which on a page this long reads as a jump. The visitor's own scrolling, tapping
 * or typing stops it, and "reduce motion" skips it.
 */
export function glideTo(target: Element | null) {
  stopCurrent?.();

  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  // Measured afresh on every frame, so content that changes height on the way can't throw it off.
  const goal = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const top = target ? target.getBoundingClientRect().top + window.scrollY - padding : 0;
    return Math.max(0, Math.min(top, max));
  };
  // "instant" overrides the smooth scroll-behavior set on <html>.
  const jump = (top: number) => window.scrollTo({ top, behavior: "instant" });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    jump(goal());
    return;
  }

  const from = window.scrollY;
  const interruptions = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const stop = () => {
    controls.stop();
    interruptions.forEach((type) => window.removeEventListener(type, stop));
    stopCurrent = undefined;
  };
  const controls = animate(0, 1, {
    duration: durationFor(Math.abs(goal() - from)),
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (progress) => jump(from + (goal() - from) * progress),
    onComplete: () => stop(),
  });
  interruptions.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  stopCurrent = stop;
}
