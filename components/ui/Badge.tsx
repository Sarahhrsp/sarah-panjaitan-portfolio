import { ReactNode } from "react";
import clsx from "clsx";

export function Badge({
  children,
  className,
  tone = "neutral",
}: {
  children: ReactNode;
  className?: string;
  tone?: "neutral" | "accent";
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-tight",
        tone === "neutral" && "border-slate-200 bg-slate-50 text-slate-600",
        tone === "accent" && "border-accent-200 bg-accent-50 text-accent-700",
        className
      )}
    >
      {children}
    </span>
  );
}
