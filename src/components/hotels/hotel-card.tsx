import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";

import type { Hotel } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "@/components/common/price-display";
import { AmenityIcon } from "@/components/hotels/amenity-icon";
import { WishlistButton } from "@/components/wishlist-button";
import { cn } from "@/lib/utils";

function GuestScore({ score }: { score: number }) {
  const label =
    score >= 9 ? "Superb" : score >= 8 ? "Excellent" : score >= 7 ? "Very good" : "Good";
  return (
    <div className="flex items-center gap-2">
      <span className="rounded-lg rounded-bl-none bg-danish-navy px-2 py-1 text-sm font-bold text-white">
        {score.toFixed(1)}
      </span>
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  );
}

export function HotelCard({
  hotel,
  layout = "grid",
  className,
}: {
  hotel: Hotel;
  layout?: "grid" | "list";
  className?: string;
}) {
  const href = `/hotels/${hotel.slug}`;
  const isList = layout === "list";

  return (
    <article
      className={cn(
        "group relative flex overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg",
        isList ? "flex-col sm:flex-row" : "flex-col",
        className
      )}
    >
      <WishlistButton
        kind="hotel"
        slug={hotel.slug}
        title={hotel.name}
        image={hotel.images[0]}
        subtitle={hotel.type}
        className="absolute right-3 top-3 z-10"
      />
      <Link
        href={href}
        className={cn(
          "relative block shrink-0 overflow-hidden",
          isList ? "aspect-[4/3] sm:w-64 sm:aspect-auto" : "aspect-[4/3]"
        )}
      >
        <Image
          src={hotel.images[0]}
          alt={hotel.name}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-white/95 text-danish-navy hover:bg-white">
          {hotel.type}
        </Badge>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-0.5 text-amber-400">
          {Array.from({ length: hotel.starRating }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        <h3 className="mt-1 font-heading text-lg font-bold leading-snug text-danish-navy">
          <Link href={href} className="hover:text-danish-red">
            {hotel.name}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {hotel.distanceFromCenterKm} km from centre
        </p>

        {isList && (
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {hotel.description}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          {hotel.amenities.slice(0, isList ? 6 : 3).map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
            >
              <AmenityIcon name={a} className="h-3 w-3" />
              {a}
            </span>
          ))}
        </div>

        <div className="mt-4">
          <GuestScore score={hotel.guestRating} />
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <PriceDisplay
            amountDkk={hotel.pricePerNightDkk}
            from
            suffix="/ night"
            size="md"
          />
          <Button asChild size="sm">
            <Link href={href}>View Deal</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
