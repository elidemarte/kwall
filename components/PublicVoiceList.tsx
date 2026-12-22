"use client";

import { useState } from "react";
import type { MediaItem } from "@/data/media";
import { MediaList } from "./MediaList";

/** Rows shown before "Show all". Short tabs show in full. */
const PREVIEW = 10;

/**
 * The "list" layout of Public Voice (`site.publicVoiceLayout`): every piece as a
 * row, featured ones raised at the top of the list.
 */
export function PublicVoiceList({ items }: { items: MediaItem[]; animate?: boolean }) {
  const [expanded, setExpanded] = useState(false);

  const collapsed = !expanded && items.length > PREVIEW + 2;
  const shown = collapsed ? items.slice(0, PREVIEW) : items;
  const remaining = items.length - shown.length;

  return (
    <>
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} of {items.length} items
      </p>

      <MediaList items={shown} className="mt-8 border-y border-line" />

      {remaining > 0 && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setExpanded(true)} className="btn btn-outline bg-surface">
            Show all <span className="font-normal text-muted">({remaining} more)</span>
          </button>
        </div>
      )}
    </>
  );
}
