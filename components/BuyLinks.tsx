import { ArrowUpRight } from "lucide-react";
import type { Book } from "@/data/books";

/** Retailer links for one book, as a row of outline buttons. */
export function BuyLinks({ book }: { book: Book }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {book.buy.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline min-h-10 px-4 py-2"
          >
            {link.label} <ArrowUpRight aria-hidden className="size-3.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
