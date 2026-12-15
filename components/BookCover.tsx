import Image from "next/image";
import type { Book } from "@/data/books";
import { cn } from "@/lib/cn";

type Props = { book: Book; className?: string; priority?: boolean };

/**
 * Shows the publisher's jacket at its own proportions when `book.cover` is set.
 * Otherwise it draws a 2:3 typographic stand-in that scales with its container
 * (sizes are in cqw).
 */
export function BookCover({ book, className, priority }: Props) {
  const frame = cn("relative aspect-[2/3] w-full shadow-xl shadow-black/25", className);

  if (book.cover) {
    return (
      <Image
        src={book.cover.src}
        alt={`Cover of ${book.title}`}
        width={book.cover.width}
        height={book.cover.height}
        sizes="(min-width: 1024px) 18rem, 50vw"
        className={cn("block h-auto w-full shadow-xl shadow-black/25", className)}
        priority={priority}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Cover of ${book.title}`}
      className={cn(frame, "@container overflow-hidden")}
      style={{ background: book.tone.bg, color: book.tone.fg }}
    >
      <div aria-hidden className="absolute inset-[5cqw] flex flex-col border border-current/25 p-[7cqw]">
        <span className="block h-[1.2cqw] w-[16cqw]" style={{ background: book.tone.rule }} />
        <p className="mt-[7cqw] font-serif text-[12.5cqw] leading-[1.02] tracking-tight">
          {book.title}
        </p>
        <p className="mt-[4cqw] text-[4.6cqw] leading-snug opacity-80">{book.subtitle}</p>
        <p className="mt-auto text-[3.6cqw] font-semibold uppercase tracking-[0.18em]">
          {book.kind === "edited" ? "Eleff · Kwall · Saiman" : "Roberta Rosenthal Kwall"}
        </p>
      </div>
    </div>
  );
}
