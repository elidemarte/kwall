"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Settings, X } from "lucide-react";
import { defaultPalette, palettes, type Palette } from "@/data/palettes";
import { cn } from "@/lib/cn";

/** The active palette and coverage layout are attributes on <html>; watch them directly. */
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-palette", "data-coverage", "data-speaking"],
  });
  return () => observer.disconnect();
};
const readPalette = () => document.documentElement.getAttribute("data-palette") ?? defaultPalette;
const readCoverage = () => document.documentElement.getAttribute("data-coverage") ?? "cards";
const readSpeaking = () => document.documentElement.getAttribute("data-speaking") ?? "band";

/** How Public Voice and the book pages show reviews, interviews and podcasts. */
const coverageLayouts = [
  { id: "list", label: "List" },
  { id: "cards", label: "Cards" },
] as const;

/** Which Speaking & Teaching section the home page shows. */
const speakingLayouts = [
  { id: "band", label: "Band" },
  { id: "photo", label: "Photo" },
] as const;

/**
 * Floating settings (gear) button for trying palettes (and the Speaking and coverage
 * layouts) on the live page. Choices are stored in localStorage and applied
 * before paint by the script in app/layout.tsx.
 * Shown only while `site.paletteSwitcher` is true.
 */
export function PaletteSwitcher() {
  const [open, setOpen] = useState(false);
  const active = useSyncExternalStore(subscribe, readPalette, () => defaultPalette);
  const coverage = useSyncExternalStore(subscribe, readCoverage, () => "cards");
  const speaking = useSyncExternalStore(subscribe, readSpeaking, () => "band");
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (panel.current && !panel.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const choose = (id: string) => {
    document.documentElement.setAttribute("data-palette", id);
    try {
      localStorage.setItem("palette", id);
    } catch {
      /* private mode: the choice just won't persist */
    }
    // Keep a shareable ?palette= link in the address bar.
    const url = new URL(window.location.href);
    url.searchParams.set("palette", id);
    window.history.replaceState(null, "", url);
  };

  /** Sets a layout attribute on <html> (e.g. data-coverage) and remembers it. */
  const chooseLayout = (key: "coverage" | "speaking", id: string) => {
    document.documentElement.setAttribute(`data-${key}`, id);
    try {
      localStorage.setItem(key, id);
    } catch {
      /* private mode: the choice just won't persist */
    }
  };

  return (
    <div ref={panel} className="fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label="Color palettes"
          className="w-[min(22rem,calc(100vw-2rem))] border border-line bg-surface shadow-2xl shadow-black/25"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Color palettes <span className="font-normal tabular-nums">({palettes.length})</span>
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="inline-flex size-8 items-center justify-center text-muted hover:text-ink"
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>
          <ul className="max-h-[60vh] overflow-y-auto py-1">
            {palettes.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => choose(p.id)}
                  aria-pressed={p.id === active}
                  className={cn(
                    "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-sunken",
                    p.id === active && "bg-sunken",
                  )}
                >
                  <Swatches palette={p} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                      {p.name}
                      {p.id === active && <Check aria-hidden className="size-3.5 text-accent" />}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{p.note}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Speaking section</p>
            <div role="group" aria-label="Speaking section layout" className="flex border border-line">
              {speakingLayouts.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => chooseLayout("speaking", l.id)}
                  aria-pressed={speaking === l.id}
                  className={cn(
                    "px-3 py-1.5 text-xs font-semibold transition-colors",
                    speaking === l.id ? "bg-ink text-bg" : "text-muted hover:text-ink",
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Public Voice &amp; coverage</p>
            <div role="group" aria-label="Public Voice and book coverage layout" className="flex border border-line">
              {coverageLayouts.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => chooseLayout("coverage", l.id)}
                  aria-pressed={coverage === l.id}
                  className={cn(
                    "px-3 py-1.5 text-xs font-semibold transition-colors",
                    coverage === l.id ? "bg-ink text-bg" : "text-muted hover:text-ink",
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
          <p className="border-t border-line px-4 py-2.5 text-xs leading-snug text-muted">
            Each palette has a light version: use the sun button in the header.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Site settings"
        className="inline-flex size-11 items-center justify-center border border-line bg-surface text-ink shadow-lg shadow-black/15 transition-colors hover:text-accent"
      >
        <Settings aria-hidden className="size-5" />
      </button>
    </div>
  );
}

/** The palette's light-mode colors as a small strip: paper, panel, accent, highlight. */
function Swatches({ palette }: { palette: Palette }) {
  const t = palette.light;
  return (
    <span aria-hidden className="mt-0.5 flex shrink-0 overflow-hidden border border-line">
      {[t.bg, t.panel, t.accent, t.highlight].map((c, i) => (
        <span key={i} className="block h-8 w-4" style={{ background: c }} />
      ))}
    </span>
  );
}
