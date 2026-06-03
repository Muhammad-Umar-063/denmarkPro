/**
 * VisitDenmark Pro — DEMO airports (Phase 3).
 * The 7 Danish airports from the PRD + 4 international origins. Used for the
 * flight-search IATA autocomplete and the interactive map transport layer.
 */

import type { Airport } from "@/data/types";

export const airports: Airport[] = [
  // Denmark
  { iata: "CPH", name: "Copenhagen Airport (Kastrup)", city: "Copenhagen", country: "Denmark", lat: 55.618, lng: 12.656 },
  { iata: "BLL", name: "Billund Airport", city: "Billund", country: "Denmark", lat: 55.7403, lng: 9.1518 },
  { iata: "AAR", name: "Aarhus Airport", city: "Aarhus", country: "Denmark", lat: 56.3, lng: 10.619 },
  { iata: "AAL", name: "Aalborg Airport", city: "Aalborg", country: "Denmark", lat: 57.0928, lng: 9.8492 },
  { iata: "RNN", name: "Bornholm Airport", city: "Rønne", country: "Denmark", lat: 55.0633, lng: 14.7596 },
  { iata: "EBJ", name: "Esbjerg Airport", city: "Esbjerg", country: "Denmark", lat: 55.5257, lng: 8.5534 },
  { iata: "KRP", name: "Midtjyllands Airport (Karup)", city: "Karup", country: "Denmark", lat: 56.2975, lng: 9.1247 },
  // International origins
  { iata: "LHR", name: "London Heathrow", city: "London", country: "United Kingdom", lat: 51.47, lng: -0.4543 },
  { iata: "FRA", name: "Frankfurt Airport", city: "Frankfurt", country: "Germany", lat: 50.0379, lng: 8.5622 },
  { iata: "OSL", name: "Oslo Gardermoen", city: "Oslo", country: "Norway", lat: 60.1976, lng: 11.1004 },
  { iata: "ARN", name: "Stockholm Arlanda", city: "Stockholm", country: "Sweden", lat: 59.6519, lng: 17.9186 },
];

const byIata = new Map(airports.map((a) => [a.iata, a]));
export function airportByIata(iata: string): Airport | undefined {
  return byIata.get(iata);
}
