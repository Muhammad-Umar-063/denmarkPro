"use client";

import * as React from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/store/use-hydrated";
import type { WishlistKind } from "@/store/types";
import { cn } from "@/lib/utils";

export function WishlistButton({
  kind,
  slug,
  title,
  image,
  subtitle,
  className,
}: {
  kind: WishlistKind;
  slug: string;
  title: string;
  image: string;
  subtitle?: string;
  className?: string;
}) {
  const id = `${kind}:${slug}`;
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.items.some((i) => i.id === id));
  const toggle = useWishlist((s) => s.toggle);
  const active = hydrated && saved;

  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Save to wishlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle({ id, kind, slug, title, image, subtitle });
        toast(active ? "Removed from wishlist" : "Saved to wishlist");
      }}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-full bg-white/90 text-danish-navy shadow-soft backdrop-blur transition-colors hover:bg-white",
        className
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-colors",
          active && "fill-danish-red text-danish-red"
        )}
      />
    </button>
  );
}
