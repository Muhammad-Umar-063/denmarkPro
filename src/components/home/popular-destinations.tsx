import * as React from "react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { DestinationCard } from "@/components/cards/destination-card";
import { getDestinations } from "@/lib/data";

export function PopularDestinations() {
  const destinations = getDestinations().slice(0, 8);
  return (
    <section className="bg-danish-cream py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Where to go"
          title="Popular Destinations"
          description="From the cobbled streets of Copenhagen to the wild light of Skagen — explore the places that make Denmark unforgettable."
          action={{ label: "All destinations", href: "/destinations" }}
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {destinations.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      </Container>
    </section>
  );
}
