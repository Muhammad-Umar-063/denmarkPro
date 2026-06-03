"use client";

import * as React from "react";
import { Link2, Mail, Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function WhatsappIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.05L2 22l5.07-1.33A10 10 0 1 0 12 2zm0 18.13c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3 .79.8-2.93-.2-.31A8.13 8.13 0 1 1 12 20.13zm4.47-6.1c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.77.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.44 1.37.56.58.18 1.1.16 1.51.1.46-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
    </svg>
  );
}

const base =
  "inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-sm font-medium text-danish-navy transition-colors hover:border-danish-sky hover:bg-secondary";

export function ShareButtons({
  title,
  path,
}: {
  title: string;
  path: string;
}) {
  const [url, setUrl] = React.useState(path);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setUrl(window.location.origin + path);
  }, [path]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Couldn't copy link");
    }
  };

  const text = encodeURIComponent(`${title} — `);
  const encodedUrl = encodeURIComponent(url);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-muted-foreground">Share:</span>
      <a
        href={`https://wa.me/?text=${text}${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, "hover:text-emerald-600")}
      >
        <WhatsappIcon className="h-4 w-4" />
        WhatsApp
      </a>
      <a
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${text}${encodedUrl}`}
        className={base}
      >
        <Mail className="h-4 w-4" />
        Email
      </a>
      <button onClick={copy} className={base}>
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" />
        ) : (
          <Link2 className="h-4 w-4" />
        )}
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
