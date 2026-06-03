import { Suspense } from "react";
import type { Metadata } from "next";

import { BookingWizard } from "@/components/booking/booking-wizard";
import { Container } from "@/components/common/container";

export const metadata: Metadata = { title: "Book" };

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-20 text-center text-muted-foreground">
          Loading booking…
        </Container>
      }
    >
      <BookingWizard />
    </Suspense>
  );
}
