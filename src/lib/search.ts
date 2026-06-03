/**
 * Client-side fuzzy search (Fuse.js) over packages, destinations and hotels.
 * No Algolia, no server — the index is built once from the local data layer.
 */

import Fuse from "fuse.js";
import {
  getPackages,
  getDestinations,
  getHotels,
  getDestinationBySlug,
} from "@/lib/data";

export type SearchCategory = "Tour" | "Destination" | "Hotel";

export interface SearchItem {
  id: string;
  category: SearchCategory;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  keywords: string;
}

export const TRENDING_SEARCHES = [
  "Copenhagen",
  "Bornholm",
  "LEGOLAND",
  "Food tour",
  "Skagen",
  "Boutique hotel",
];

function buildItems(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const p of getPackages()) {
    items.push({
      id: `tour-${p.slug}`,
      category: "Tour",
      title: p.title,
      subtitle: `${p.category} · ${p.region}`,
      href: `/tours/${p.slug}`,
      image: p.coverImage,
      keywords: `${p.summary} ${p.highlights.join(" ")} ${p.region}`,
    });
  }

  for (const d of getDestinations()) {
    items.push({
      id: `dest-${d.slug}`,
      category: "Destination",
      title: d.name,
      subtitle: d.region,
      href: `/destinations/${d.slug}`,
      image: d.heroImage,
      keywords: `${d.shortDesc} ${(d.attractions ?? [])
        .map((a) => a.name)
        .join(" ")}`,
    });
  }

  for (const h of getHotels()) {
    const city = getDestinationBySlug(h.destination)?.name ?? h.destination;
    items.push({
      id: `hotel-${h.slug}`,
      category: "Hotel",
      title: h.name,
      subtitle: `${h.type} · ${city}`,
      href: `/hotels/${h.slug}`,
      image: h.images[0],
      keywords: `${city} ${h.amenities.join(" ")} ${h.type}`,
    });
  }

  return items;
}

const items = buildItems();

const fuse = new Fuse(items, {
  keys: [
    { name: "title", weight: 0.6 },
    { name: "subtitle", weight: 0.2 },
    { name: "keywords", weight: 0.2 },
  ],
  threshold: 0.4,
  ignoreLocation: true,
  minMatchCharLength: 2,
});

export function searchAll(query: string, limit = 10): SearchItem[] {
  const q = query.trim();
  if (!q) return [];
  return fuse.search(q, { limit }).map((r) => r.item);
}

const CATEGORY_ORDER: SearchCategory[] = ["Tour", "Destination", "Hotel"];

export function searchGrouped(
  query: string,
  perCategory = 4
): { category: SearchCategory; items: SearchItem[] }[] {
  const results = searchAll(query, 30);
  return CATEGORY_ORDER.map((category) => ({
    category,
    items: results.filter((r) => r.category === category).slice(0, perCategory),
  })).filter((group) => group.items.length > 0);
}
