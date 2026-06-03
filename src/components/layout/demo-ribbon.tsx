import * as React from "react";
import { Info } from "lucide-react";

/** Persistent thin ribbon setting client expectations. */
export function DemoRibbon() {
  return (
    <div className="bg-danish-navy text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-medium">
        <Info className="h-3.5 w-3.5 shrink-0 text-danish-sky-light" />
        <span>
          DEMO — sample data, no real bookings or charges. Your account &amp;
          bookings are saved only in this browser.
        </span>
      </div>
    </div>
  );
}
