import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Danish-flag-inspired mark + wordmark. */
export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="VisitDenmark Pro — home"
    >
      <span className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-xl bg-danish-red shadow-sm transition-transform group-hover:scale-105">
        {/* Scandinavian cross */}
        <span className="absolute inset-y-0 left-[34%] w-[16%] bg-white" />
        <span className="absolute inset-x-0 top-[42%] h-[16%] bg-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-lg font-extrabold tracking-tight",
            variant === "light" ? "text-white" : "text-danish-navy"
          )}
        >
          VisitDenmark
          <span className="text-danish-red"> Pro</span>
        </span>
      </span>
    </Link>
  );
}
