import { Suspense } from "react";
import type { Metadata } from "next";

import { HotelListing } from "@/components/hotels/hotel-listing";
import { Container } from "@/components/common/container";
import { getHotels, getDestinations } from "@/lib/data";

export const metadata: Metadata = { title: "Hotels" };

export default function HotelsPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-20 text-center text-muted-foreground">
          Loading stays…
        </Container>
      }
    >
      <HotelListing hotels={getHotels()} destinations={getDestinations()} />
    </Suspense>
  );
}
