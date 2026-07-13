import { ReactNode } from "react";
import clsx from "clsx";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
  align?: "left" | "center";
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  headerClassName,
  align = "left",
}: SectionProps) {
  return (
    <section id={id} className={clsx("py-24 md:py-32 scroll-mt-24", className)}>
      <Container>
        {(eyebrow || title || description) && (
          <FadeIn
            className={clsx(
              "mb-14 md:mb-20",
              align === "center" && "text-center mx-auto max-w-2xl",
              headerClassName
            )}
          >
            {eyebrow && (
              <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-600">
                <span className="h-1 w-1 rounded-full bg-accent-500" />
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="text-display-md text-ink balance">{title}</h2>
            )}
            {description && (
              <p className="mt-4 text-lg leading-relaxed text-slate-500 balance">
                {description}
              </p>
            )}
          </FadeIn>
        )}
        {children}
      </Container>
    </section>
  );
}
