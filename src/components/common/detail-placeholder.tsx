import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Hammer } from "lucide-react";

import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "@/components/common/price-display";

interface DetailPlaceholderProps {
  image: string;
  eyebrow?: string;
  title: string;
  description: string;
  chips?: string[];
  phase?: string;
  priceDkk?: number;
  priceSuffix?: string;
  backHref: string;
  backLabel: string;
}

/**
 * Data-aware placeholder for detail routes (tours, destinations, blog posts).
 * It surfaces the real item — image, name, summary — so the demo feels wired
 * up, while noting the full page is delivered in a later phase.
 */
export function DetailPlaceholder({
  image,
  eyebrow,
  title,
  description,
  chips,
  phase,
  priceDkk,
  priceSuffix,
  backHref,
  backLabel,
}: DetailPlaceholderProps) {
  return (
    <article>
      <div className="relative flex min-h-[60vh] items-end overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-danish-navy/90 via-danish-navy/40 to-danish-navy/20" />
        <Container className="relative pb-12 pt-24 text-white">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>
          {eyebrow && (
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-danish-sky-light">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 max-w-3xl font-heading text-4xl font-extrabold sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-white/90">{description}</p>
          {chips && chips.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span
                  key={c}
                  className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur-sm"
                >
                  {c}
                </span>
              ))}
            </div>
          )}
        </Container>
      </div>

      <Container className="py-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-danish-navy">
              <Hammer className="h-4 w-4 text-danish-sky" />
              Full detail &amp; booking page built in {phase ?? "a later phase"}
            </p>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              This preview confirms the content is wired to the data layer. The
              complete page — galleries, itinerary, availability, reviews and
              the booking flow — comes next.
            </p>
          </div>
          {typeof priceDkk === "number" && (
            <div className="text-right">
              <PriceDisplay
                amountDkk={priceDkk}
                from
                suffix={priceSuffix}
                size="lg"
              />
              <Button className="mt-3 w-full" disabled>
                Book Now (Phase 4)
              </Button>
            </div>
          )}
        </div>
      </Container>
    </article>
  );
}
