import * as React from "react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { OfferCard } from "@/components/cards/offer-card";
import { getOffers } from "@/lib/data";

export function SpecialOffers() {
  const offers = getOffers();
  return (
    <section className="bg-danish-cream py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Limited time"
          title="Special Offers"
          description="Seasonal deals on our most popular experiences. Book early and save."
          action={{ label: "See all deals", href: "/packages" }}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </Container>
    </section>
  );
}
