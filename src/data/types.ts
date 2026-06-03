/**
 * VisitDenmark Pro — DEMO data model.
 *
 * This file is the single typed contract for all seed data and the app.
 * Phase 2+ extends these interfaces (itineraries, hotels, flights, etc.).
 *
 * NOTE: This is a demo. There is no backend — every entity below is seeded
 * locally in /src/data/*.ts and read through the getters in /src/lib/data.ts.
 */

/** Tourism regions of Denmark used for filtering and grouping. */
export type Region =
  | "Capital Region"
  | "Zealand"
  | "Funen"
  | "Southern Denmark"
  | "Central Denmark"
  | "North Denmark"
  | "Bornholm";

/** Tour categories (drives the Phase 2 filter sidebar). */
export type Category =
  | "Cultural"
  | "Adventure"
  | "Family"
  | "Luxury"
  | "Budget"
  | "Eco/Nature"
  | "Foodie";

export type Difficulty = "Easy" | "Moderate" | "Challenging";

export type GroupType = "Solo" | "Couple" | "Family" | "Group" | "Any";

export type Season = "Spring" | "Summer" | "Autumn" | "Winter" | "All Year";

/** A Danish destination / city. */
export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: Region;
  shortDesc: string;
  longDesc: string;
  heroImage: string;
  gallery: string[];
  lat: number;
  lng: number;
  featured: boolean;
  /** Top attractions (Phase 2 — shown on the destination detail page + map). */
  attractions?: Attraction[];
  /** Seeded monthly weather averages (mock — no weather API). */
  weather?: MonthlyWeather[];
  /** Short local tips for the detail page. */
  localTips?: string[];
}

/** A point of interest within a destination. */
export interface Attraction {
  name: string;
  photo: string;
  description: string;
  lat: number;
  lng: number;
}

/** Mock monthly weather average for the destination weather widget. */
export interface MonthlyWeather {
  /** Short month label, e.g. "Jan". */
  month: string;
  highC: number;
  lowC: number;
  /** One of: Sunny | Cloudy | Rainy | Snowy | Windy. */
  condition: string;
}

/** A bookable tour package. */
export interface Package {
  id: string;
  slug: string;
  title: string;
  summary: string;
  region: Region;
  category: Category;
  durationDays: number;
  durationNights: number;
  basePriceDkk: number;
  difficulty: Difficulty;
  groupType: GroupType;
  season: Season;
  rating: number;
  reviewCount: number;
  coverImage: string;
  gallery: string[];
  highlights: string[];
  featured: boolean;
  /** Departure city, shown on cards / detail overview. */
  departureCity?: string;
  /** Languages the tour is guided in. */
  languages?: string[];
  /** Meeting point for the tour, rendered on the detail-page Leaflet map. */
  meetingPoint?: MeetingPoint;
  /** Maximum group size (overview bar + per-group pricing). */
  maxGroupSize?: number;
  /** Children discount percentage (0–100) for the pricing breakdown. */
  childDiscountPct?: number;
}

export interface MeetingPoint {
  name: string;
  address?: string;
  lat: number;
  lng: number;
}

/** A seasonal special offer / promotion. */
export interface Offer {
  id: string;
  title: string;
  description: string;
  discountPct: number;
  badge: string;
  image: string;
  /** ISO date string. */
  validUntil: string;
  /** Optional CTA target (defaults to /packages). */
  href?: string;
}

/** A traveler review. May be attached to a package. */
export interface Review {
  id: string;
  packageId?: string;
  /** Set when the review is for a hotel (Phase 3). */
  hotelId?: string;
  authorName: string;
  authorAvatar: string;
  rating: number;
  title: string;
  body: string;
  /** ISO date string. */
  createdAt: string;
  /** Verified booking badge. */
  verified?: boolean;
  /** Country the traveler is from (display only). */
  authorCountry?: string;
}

/** A travel-inspiration blog post. */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  author: string;
  /** ISO date string. */
  publishedAt: string;
  body: string;
  /** Optional content tag. */
  tag?: string;
  /** Estimated read time in minutes. */
  readMinutes?: number;
}

/* ----------------------- Phase 2: package detail data ---------------------- */

/** One day of a package's itinerary. */
export interface ItineraryDay {
  packageId: string;
  dayNumber: number;
  title: string;
  description: string;
  /** Meals provided, e.g. ["Breakfast", "Dinner"]. */
  meals: string[];
  /** Where you stay that night (or "—" for the final day). */
  accommodation: string;
}

/** A single included / excluded line item for a package. */
export interface PackageInclusion {
  packageId: string;
  type: "included" | "excluded";
  text: string;
}

/** An optional paid add-on for a package. */
export interface PackageAddon {
  id: string;
  packageId: string;
  name: string;
  priceDkk: number;
  /** Optional helper text. */
  description?: string;
}

export type AvailabilityStatus = "available" | "limited" | "full";

/** Availability for a package on a specific date. */
export interface AvailabilityDay {
  packageId: string;
  /** ISO date "YYYY-MM-DD". */
  date: string;
  status: AvailabilityStatus;
  spotsLeft: number;
}

/** A traveler question + answer for a package. */
export interface QA {
  id: string;
  packageId: string;
  question: string;
  answer: string;
  askedBy: string;
  /** ISO date string. */
  createdAt: string;
}

/* -------------------------- Phase 3: hotels ------------------------------ */

export type HotelType =
  | "Hotel"
  | "Airbnb"
  | "Hostel"
  | "Boutique"
  | "Guesthouse"
  | "Glamping"
  | "Cabin";

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  /** Destination slug this hotel belongs to (e.g. "copenhagen"). */
  destination: string;
  type: HotelType;
  /** 1–5 stars. */
  starRating: number;
  /** Guest score out of 10. */
  guestRating: number;
  pricePerNightDkk: number;
  distanceFromCenterKm: number;
  amenities: string[];
  images: string[];
  lat: number;
  lng: number;
  description: string;
  houseRules: string[];
}

export type RoomTypeName = "Single" | "Double" | "Suite" | "Family";

export interface HotelRoomType {
  hotelId: string;
  name: RoomTypeName;
  priceDkk: number;
  capacity: number;
}

export interface HotelAvailabilityDay {
  hotelId: string;
  /** ISO date "YYYY-MM-DD". */
  date: string;
  available: boolean;
  priceDkk: number;
}

/* -------------------------- Phase 3: flights ----------------------------- */

export type CabinClass = "Economy" | "Premium" | "Business";

export interface Flight {
  id: string;
  airline: string;
  /** Airline code/seed used to render an initials badge (demo). */
  airlineLogo: string;
  originIata: string;
  destIata: string;
  /** Clock time "HH:MM" (24h). */
  departTime: string;
  arriveTime: string;
  durationMin: number;
  stops: number;
  priceDkk: number;
  cabin: CabinClass;
}

export interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

/* --------------------- Phase 3: map food stops --------------------------- */

export interface FoodStop {
  id: string;
  name: string;
  city: string;
  description: string;
  image: string;
  lat: number;
  lng: number;
}
