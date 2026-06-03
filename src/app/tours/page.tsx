import { Suspense } from "react";
import type { Metadata } from "next";

import { TourListing } from "@/components/tours/tour-listing";
import { Container } from "@/components/common/container";
import { getPackages } from "@/lib/data";

export const metadata: Metadata = { title: "Tours" };

export default function ToursPage() {
  const packages = getPackages();
  return (
    <Suspense
      fallback={
        <Container className="py-20 text-center text-muted-foreground">
          Loading tours…
        </Container>
      }
    >
      <TourListing
        packages={packages}
        title="All Tours & Packages"
        subtitle="Browse every Denmark experience. Filter by duration, price, category, region and more — share the link to keep your selection."
      />
    </Suspense>
  );
}
