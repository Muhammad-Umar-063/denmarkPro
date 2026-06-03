"use client";

import * as React from "react";
import { Cookie } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const CONSENT_KEY = "vdp:cookie-consent";

/** GDPR-style cookie consent banner. Choice stored in localStorage (demo). */
export function CookieBanner() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    try {
      const choice = localStorage.getItem(CONSENT_KEY);
      if (!choice) setVisible(true);
    } catch {
      /* ignore */
    }
  }, []);

  const decide = (choice: "accepted" | "rejected") => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 rounded-2xl border border-border bg-white p-4 shadow-soft-lg sm:flex-row sm:items-center sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-danish-sky-soft text-danish-sky">
            <Cookie className="h-5 w-5" />
          </span>
          <p className="text-sm leading-relaxed text-muted-foreground">
            We use cookies to enhance your browsing experience and analyse
            traffic. See our{" "}
            <Link
              href="/cookies"
              className="font-medium text-danish-red underline-offset-2 hover:underline"
            >
              Cookie Policy
            </Link>
            .{" "}
            <span className="text-xs">(Demo — no real tracking.)</span>
          </p>
        </div>
        <div className="flex shrink-0 gap-2 sm:ml-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => decide("rejected")}
          >
            Reject
          </Button>
          <Button size="sm" onClick={() => decide("accepted")}>
            Accept all
          </Button>
        </div>
      </div>
    </div>
  );
}
