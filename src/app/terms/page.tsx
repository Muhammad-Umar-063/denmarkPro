import type { Metadata } from "next";
import { ComingSoon } from "@/components/common/coming-soon";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <ComingSoon
      title="Terms & Conditions"
      description="A demonstration build with no real bookings or charges. Full terms of service are part of the production build."
    />
  );
}
