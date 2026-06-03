import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import type { Offer } from "@/data/types";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export function OfferCard({
  offer,
  className,
}: {
  offer: Offer;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg",
        className
      )}
    >
      <Image
        src={offer.image}
        alt={offer.title}
        fill
        sizes="(max-width: 768px) 100vw, 400px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-danish-navy/95 via-danish-navy/55 to-danish-navy/10" />

      <div className="absolute left-5 top-5 flex items-center gap-2">
        <span className="rounded-full bg-danish-red px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm">
          {offer.badge}
        </span>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-danish-red">
          -{offer.discountPct}%
        </span>
      </div>

      <div className="relative">
        <h3 className="font-heading text-2xl font-bold leading-tight">
          {offer.title}
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-white/85">
          {offer.description}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75">
            <Clock className="h-3.5 w-3.5" />
            Valid until {formatDate(offer.validUntil)}
          </span>
          <Button
            asChild
            size="sm"
            variant="secondary"
            className="bg-white text-danish-navy hover:bg-white/90"
          >
            <Link href={offer.href ?? "/packages"}>
              Grab deal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
