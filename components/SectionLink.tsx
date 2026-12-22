"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { glideTo } from "@/lib/glide";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  /** A home-page section, e.g. "/#events", or "/" for the top of the home page. */
  href: string;
  /**
   * Milliseconds to wait before scrolling. For links inside something that closes on
   * click (the mobile menu): its closing animation would otherwise cancel the scroll.
   */
  scrollDelay?: number;
};

/**
 * Link to a section of the home page. When that section is already on the page,
 * it glides there directly: going through the router for a same-page "/#id"
 * link re-requests the page, which delayed the jump by about a second and could
 * land on the wrong section when clicks came quickly. From other pages it is an
 * ordinary navigation.
 */
export function SectionLink({ href, onClick, scrollDelay = 0, ...props }: Props) {
  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        const [path, id] = href.split("#");
        const target = id ? document.getElementById(id) : null;
        if ((id && !target) || (path || "/") !== window.location.pathname) return;

        e.preventDefault();
        if (window.location.hash !== (id ? `#${id}` : "")) window.history.pushState(null, "", href);
        const scroll = () => glideTo(target);
        if (scrollDelay > 0) window.setTimeout(scroll, scrollDelay);
        else scroll();
      }}
    />
  );
}
