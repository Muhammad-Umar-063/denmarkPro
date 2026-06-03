import * as React from "react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { PackageCard } from "@/components/cards/package-card";
import { getFeaturedPackages } from "@/lib/data";

export function FeaturedPackages() {
  const featured = getFeaturedPackages(6);
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Handpicked journeys"
          title="Featured Tour Packages"
          description="Our most-loved Denmark itineraries — from quick city escapes to island adventures, each with a clear price and what's included."
          action={{ label: "View all packages", href: "/packages" }}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} priority={i < 3} />
          ))}
        </div>
      </Container>
    </section>
  );
}
