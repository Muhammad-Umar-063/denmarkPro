"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

/**
 * Clears all demo state kept in localStorage (prefs, cookie consent, and — in
 * later phases — account, bookings, wishlist, reviews). Then reloads.
 */
export function ResetDemoData({ className }: { className?: string }) {
  const reset = () => {
    try {
      const keys: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("vdp")) keys.push(k);
      }
      keys.forEach((k) => localStorage.removeItem(k));
      toast.success("Demo data reset", {
        description: "Reloading with fresh sample data…",
      });
      setTimeout(() => window.location.reload(), 800);
    } catch {
      toast.error("Couldn't reset demo data in this browser.");
    }
  };

  return (
    <button
      type="button"
      onClick={reset}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white",
        className
      )}
    >
      <RotateCcw className="h-3.5 w-3.5" />
      Reset demo data
    </button>
  );
}
