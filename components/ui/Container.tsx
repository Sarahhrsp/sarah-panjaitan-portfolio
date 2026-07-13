import { HTMLAttributes } from "react";
import clsx from "clsx";

export function Container({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx("container-content", className)} {...props}>
      {children}
    </div>
  );
}
