import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
  /** Set on a navy section: gold eyebrow, cream text. */
  onNavy?: boolean;
};

/** Eyebrow + serif title + optional intro, used at the top of every home section. */
export function SectionHeading({ id, eyebrow, title, children, onNavy }: Props) {
  return (
    <Reveal className="max-w-2xl">
      <p className={cn("eyebrow", onNavy && "text-gold")}>{eyebrow}</p>
      <h2 id={id} className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {children && <p className={cn("mt-4 text-lg leading-relaxed", onNavy ? "text-cream-muted" : "text-muted")}>{children}</p>}
    </Reveal>
  );
}
