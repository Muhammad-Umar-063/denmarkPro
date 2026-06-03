import { Suspense } from "react";
import type { Metadata } from "next";

import { TourListing } from "@/components/tours/tour-listing";
import { Container } from "@/components/common/container";
import { getPackages } from "@/lib/data";

export const metadata: Metadata = { title: "Packages" };

export default function PackagesPage() {
  const packages = getPackages();
  return (
    <Suspense
      fallback={
        <Container className="py-20 text-center text-muted-foreground">
          Loading packages…
        </Container>
      }
    >
      <TourListing
        packages={packages}
        title="Tour Packages"
        subtitle="Our complete collection of multi-day Denmark packages, with rich filtering and sorting."
      />
    </Suspense>
  );
}
