/**
 * VisitDenmark Pro — seasonal special offers (DEMO).
 *
 * Hand-curated promotions surfaced on the homepage and offers banner.
 * Every image goes through the centralized `img()` helper so production
 * can swap to licensed photography without touching this file.
 */

import type { Offer } from "@/data/types";
import { img, PHOTOS } from "@/lib/images";

export const offers: Offer[] = [
  {
    id: "offer-1",
    title: "Summer Islands Escape",
    description:
      "Sail the sun-drenched Danish archipelago and save big on our most-loved island getaways booked before the season peaks.",
    discountPct: 20,
    badge: "SUMMER SALE",
    image: img(PHOTOS.coast[2], 1600),
    validUntil: "2026-08-31",
    href: "/tours/bornholm-island-escape",
  },
  {
    id: "offer-2",
    title: "Autumn City Breaks",
    description:
      "Wander cobbled streets, cosy cafés and golden harbours on a crisp autumn break through Denmark's most charming cities.",
    discountPct: 15,
    badge: "EARLY BIRD",
    image: img(PHOTOS.city[0], 1600),
    validUntil: "2026-11-15",
    href: "/packages",
  },
  {
    id: "offer-3",
    title: "Christmas Markets & Winter Hygge",
    description:
      "Cosy up to twinkling lights, mulled gløgg and festive markets with last-minute savings on our magical winter journeys.",
    discountPct: 25,
    badge: "LAST MINUTE",
    image: img(PHOTOS.nature[3], 1600),
    validUntil: "2026-12-23",
    href: "/packages",
  },
];
