import * as React from "react";
import Image from "next/image";
import { BadgeCheck, Quote } from "lucide-react";

import type { Review } from "@/data/types";
import { RatingStars } from "@/components/common/rating-stars";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ReviewCard({
  review,
  className,
}: {
  review: Review;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft",
        className
      )}
    >
      <Quote className="h-7 w-7 text-danish-red/25" />
      <RatingStars
        value={review.rating}
        showValue={false}
        size="sm"
        className="mt-3"
      />
      <h3 className="mt-3 font-heading text-base font-bold text-danish-navy">
        {review.title}
      </h3>
      <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        “{review.body}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
        <Image
          src={review.authorAvatar}
          alt={review.authorName}
          width={40}
          height={40}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-danish-navy">
            <span className="truncate">{review.authorName}</span>
            {review.verified && (
              <BadgeCheck className="h-4 w-4 shrink-0 text-danish-sky" />
            )}
          </div>
          <div className="text-xs text-muted-foreground">
            {review.authorCountry ? `${review.authorCountry} · ` : ""}
            {formatDate(review.createdAt)}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
