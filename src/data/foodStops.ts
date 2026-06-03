/**
 * VisitDenmark Pro — DEMO food stops (Phase 3).
 * A handful of notable Danish food destinations for the interactive map's
 * "Food" layer. Coordinates are approximate.
 */

import type { FoodStop } from "@/data/types";
import { img, PHOTOS } from "@/lib/images";

export const foodStops: FoodStop[] = [
  {
    id: "torvehallerne",
    name: "Torvehallerne Market",
    city: "Copenhagen",
    description:
      "Copenhagen's beloved glass food halls — smørrebrød, coffee, cheese and New Nordic stalls.",
    image: img(PHOTOS.food[0]),
    lat: 55.6837,
    lng: 12.5698,
  },
  {
    id: "reffen",
    name: "Reffen Street Food",
    city: "Copenhagen",
    description:
      "Scandinavia's largest street-food market on the harbour at Refshaleøen.",
    image: img(PHOTOS.food[2]),
    lat: 55.6928,
    lng: 12.601,
  },
  {
    id: "aarhus-street-food",
    name: "Aarhus Street Food",
    city: "Aarhus",
    description:
      "An indoor world-cuisine hall steps from the central station.",
    image: img(PHOTOS.food[1]),
    lat: 56.1496,
    lng: 10.2045,
  },
  {
    id: "storms-pakhus",
    name: "Storms Pakhus",
    city: "Odense",
    description:
      "Odense's buzzing street-food warehouse with 30+ kitchens and bars.",
    image: img(PHOTOS.food[3]),
    lat: 55.4015,
    lng: 10.385,
  },
  {
    id: "svaneke-rogeri",
    name: "Svaneke Røgeri",
    city: "Bornholm",
    description:
      "Traditional island smokehouse famous for golden smoked herring.",
    image: img(PHOTOS.food[0]),
    lat: 55.138,
    lng: 14.786,
  },
  {
    id: "aalborg-streetfood",
    name: "Aalborg Street Food",
    city: "Aalborg",
    description: "Waterfront food market in a converted harbour hall.",
    image: img(PHOTOS.food[2]),
    lat: 57.0537,
    lng: 9.9187,
  },
  {
    id: "gilleleje-havn",
    name: "Gilleleje Harbour",
    city: "Gilleleje",
    description:
      "Fresh-off-the-boat seafood shacks on the Danish Riviera.",
    image: img(PHOTOS.coast[1]),
    lat: 56.123,
    lng: 12.312,
  },
];
