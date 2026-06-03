import type { Metadata } from "next";
import { DestinationIndex } from "@/components/destinations/destination-index";
import { getDestinations } from "@/lib/data";

export const metadata: Metadata = { title: "Destinations" };

export default function DestinationsPage() {
  return <DestinationIndex destinations={getDestinations()} />;
}
