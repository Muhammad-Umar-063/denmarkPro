import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Users } from "lucide-react";

import type { Package } from "@/data/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/common/rating-stars";
import { PriceDisplay } from "@/components/common/price-display";
import { WishlistButton } from "@/components/wishlist-button";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  pkg: Package;
  layout?: "grid" | "list";
  className?: string;
  priority?: boolean;
}

export function PackageCard({
  pkg,
  layout = "grid",
  className,
  priority = false,
}: PackageCardProps) {
  const href = `/tours/${pkg.slug}`;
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
        kind="tour"
        slug={pkg.slug}
        title={pkg.title}
        image={pkg.coverImage}
        subtitle={`${pkg.category} · ${pkg.region}`}
        className="absolute right-3 top-3 z-10"
      />
      <Link
        href={href}
        className={cn(
          "relative block shrink-0 overflow-hidden",
          isList ? "sm:w-72 aspect-[4/3] sm:aspect-auto" : "aspect-[4/3]"
        )}
      >
        <Image
          src={pkg.coverImage}
          alt={pkg.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge className="bg-white/95 text-danish-navy hover:bg-white">
            {pkg.category}
          </Badge>
          {pkg.featured && (
            <Badge className="bg-danish-red text-white hover:bg-danish-red">
              Featured
            </Badge>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-3 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {pkg.durationDays}d / {pkg.durationNights}n
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {pkg.region}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {pkg.groupType}
          </span>
        </div>

        <h3 className="font-heading text-lg font-bold leading-snug text-danish-navy">
          <Link href={href} className="hover:text-danish-red">
            {pkg.title}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
          {pkg.summary}
        </p>

        {pkg.highlights.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {pkg.highlights.slice(0, isList ? 4 : 2).map((h) => (
              <li
                key={h}
                className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
              >
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4">
          <RatingStars value={pkg.rating} count={pkg.reviewCount} size="sm" />
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <PriceDisplay
            amountDkk={pkg.basePriceDkk}
            from
            suffix="/ person"
            size="lg"
          />
          <Button asChild size="sm">
            <Link href={href}>Book Now</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
