import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

/** Eyebrow + serif title + optional intro, used at the top of every home section. */
export function SectionHeading({ id, eyebrow, title, children }: Props) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  );
}
