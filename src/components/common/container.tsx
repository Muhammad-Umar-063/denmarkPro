import * as React from "react";
import { cn } from "@/lib/utils";

/** Centered max-width content wrapper with responsive padding. */
export function Container({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl container-px", className)}
      {...props}
    >
      {children}
    </div>
  );
}
