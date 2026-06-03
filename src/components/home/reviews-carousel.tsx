"use client";

import * as React from "react";
import type { Review } from "@/data/types";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ReviewCard } from "@/components/cards/review-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

export function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [selected, setSelected] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setSelected(api.selectedScrollSnap());
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  // Gentle auto-advance (pauses on pointer interaction via embla internals).
  React.useEffect(() => {
    if (!api) return;
    const id = setInterval(() => {
      if (api.canScrollNext()) api.scrollNext();
      else api.scrollTo(0);
    }, 5000);
    return () => clearInterval(id);
  }, [api]);

  return (
    <section className="bg-danish-cream py-16 sm:py-20">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Loved by travelers"
          title="What our travelers say"
          description="Real words from people who explored Denmark with us."
        />
        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: true }}
          className="mt-10"
        >
          <CarouselContent className="-ml-4">
            {reviews.map((review) => (
              <CarouselItem
                key={review.id}
                className="pl-4 sm:basis-1/2 lg:basis-1/3"
              >
                <ReviewCard review={review} className="h-full" />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex items-center justify-center gap-4">
            <CarouselPrevious className="static translate-y-0" />
            <div className="flex items-center gap-2">
              {Array.from({ length: count }).map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => api?.scrollTo(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === selected
                      ? "w-6 bg-danish-red"
                      : "w-2 bg-danish-navy/20 hover:bg-danish-navy/40"
                  )}
                />
              ))}
            </div>
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </Container>
    </section>
  );
}
