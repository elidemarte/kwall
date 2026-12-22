"use client";

import { useEffect, useRef, type ComponentProps } from "react";

type Props = ComponentProps<"div"> & {
  /** Milliseconds to hold back, to stagger neighbours. */
  delay?: number;
};

/**
 * A div that fades and rises into place the first time it is scrolled into view
 * (styles: `[data-reveal]` in globals.css). It is only hidden once the script runs,
 * and only if it is still below the screen, so the content is always there without
 * JavaScript and nothing already visible blinks.
 */
export function Reveal({ delay = 0, style, ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return <div ref={ref} style={delay ? { ...style, transitionDelay: `${delay}ms` } : style} {...props} />;
}
