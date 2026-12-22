import { site } from "@/data/site";
import { cn } from "@/lib/cn";

type SocialId = (typeof site.socials)[number]["id"];

/** Brand marks drawn inline: lucide-react no longer ships brand icons. 24×24 viewBox. */
function Mark({ id, className }: { id: SocialId; className?: string }) {
  const common = { viewBox: "0 0 24 24", "aria-hidden": true, className } as const;
  switch (id) {
    case "x":
      return (
        <svg {...common} fill="currentColor">
          <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common} fill="currentColor">
          <path d="M9.1 23.69v-7.98H6.63v-3.67H9.1v-1.58c0-4.09 1.85-5.98 5.86-5.98.4 0 .96.04 1.47.1.39.04.77.1 1.14.2v3.32c-.22-.02-.44-.03-.65-.03-.25-.01-.49-.01-.73-.01-.71 0-1.26.1-1.68.31-.28.14-.51.36-.68.62-.26.42-.37 1-.37 1.75v1.3h3.92l-.39 2.1-.29 1.57h-3.24v8.24C19.4 23.24 24 18.18 24 12.04c0-6.63-5.37-12-12-12S0 5.41 0 12.04c0 5.63 3.87 10.35 9.1 11.65Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common} fill="currentColor">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.89 1.64-1.84 3.37-1.84 3.6 0 4.27 2.37 4.27 5.46v6.27ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
  }
}

type Props = {
  className?: string;
  /** Square icon buttons (header) or icon + handle rows (contact, press). */
  variant?: "icons" | "list";
  /** Set on a navy background (icons only). */
  onNavy?: boolean;
};

/** Her social profiles, in the order set in data/site.ts. */
export function SocialLinks({ className, variant = "icons", onNavy }: Props) {
  if (variant === "list") {
    return (
      <ul className={cn("space-y-3", className)}>
        {site.socials.map((s) => (
          <li key={s.id}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-sm"
            >
              <Mark id={s.id} className="size-4 shrink-0 text-accent" />
              <span>
                <span className="font-medium group-hover:underline">{s.label}</span>{" "}
                <span className="text-muted">{s.handle}</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {site.socials.map((s) => (
        <li key={s.id}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (opens in a new tab)`}
            title={s.label}
            className={cn(
              "inline-flex size-9 items-center justify-center transition-colors",
              onNavy ? "text-cream-muted hover:text-cream" : "text-muted hover:text-ink",
            )}
          >
            <Mark id={s.id} className="size-[1.05rem]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
