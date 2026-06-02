import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <div className="container">
        {(eyebrow || title) && (
          <div className="mb-8 max-w-3xl">
            {eyebrow ? <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">{eyebrow}</p> : null}
            {title ? <h2 className="text-3xl font-semibold md:text-5xl">{title}</h2> : null}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
