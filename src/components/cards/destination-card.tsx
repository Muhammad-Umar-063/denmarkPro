import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import type { Destination } from "@/data/types";
import { WishlistButton } from "@/components/wishlist-button";
import { cn } from "@/lib/utils";

interface DestinationCardProps {
  destination: Destination;
  className?: string;
  priority?: boolean;
}

export function DestinationCard({
  destination,
  className,
  priority = false,
}: DestinationCardProps) {
  return (
    <div className={cn("group relative", className)}>
      <Link
        href={`/destinations/${destination.slug}`}
        className="relative block aspect-[3/4] overflow-hidden rounded-2xl shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg"
      >
        <Image
          src={destination.heroImage}
          alt={destination.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, 300px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-danish-navy/90 via-danish-navy/20 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="mb-1 flex items-center gap-1 text-xs font-medium text-white/80">
            <MapPin className="h-3 w-3" />
            {destination.region}
          </div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-xl font-bold">
              {destination.name}
            </h3>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 backdrop-blur-sm transition-colors group-hover:bg-danish-red">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-1 line-clamp-2 text-sm text-white/85">
            {destination.shortDesc}
          </p>
        </div>
      </Link>
      <WishlistButton
        kind="destination"
        slug={destination.slug}
        title={destination.name}
        image={destination.heroImage}
        subtitle={destination.region}
        className="absolute right-3 top-3 z-10"
      />
    </div>
  );
}
