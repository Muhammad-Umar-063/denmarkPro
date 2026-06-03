import type { Metadata } from "next";
import { FlightSearch } from "@/components/flights/flight-search";
import { getFlights, getAirports } from "@/lib/data";

export const metadata: Metadata = { title: "Flights" };

export default function FlightsPage() {
  return <FlightSearch flights={getFlights()} airports={getAirports()} />;
}
