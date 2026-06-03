/**
 * Typed data access layer (DEMO).
 *
 * Every component reads content through these getters — never directly from the
 * seed modules. This is the single seam where a real API/CMS can be swapped in
 * later without touching any UI.
 */

import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { offers } from "@/data/offers";
import { reviews } from "@/data/reviews";
import { blogPosts } from "@/data/blogPosts";
import { itineraries } from "@/data/itineraries";
import { inclusions } from "@/data/inclusions";
import { addons } from "@/data/addons";
import { availability } from "@/data/availability";
import { packageQA } from "@/data/packageQA";
import { hotels } from "@/data/hotels";
import { hotelRoomTypes } from "@/data/hotelRoomTypes";
import { hotelAvailability } from "@/data/hotelAvailability";
import { hotelReviews } from "@/data/hotelReviews";
import { flights } from "@/data/flights";
import { airports } from "@/data/airports";
import { foodStops } from "@/data/foodStops";
import { monthlyWeather } from "@/lib/weather";
import type {
  Airport,
  AvailabilityDay,
  BlogPost,
  Destination,
  Flight,
  FoodStop,
  Hotel,
  HotelAvailabilityDay,
  HotelRoomType,
  ItineraryDay,
  MonthlyWeather,
  Offer,
  Package,
  PackageAddon,
  PackageInclusion,
  QA,
  Region,
  Review,
} from "@/data/types";

/* ----------------------------- Destinations ----------------------------- */

export function getDestinations(): Destination[] {
  return destinations;
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getFeaturedDestinations(limit?: number): Destination[] {
  const list = destinations.filter((d) => d.featured);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getDestinationsByRegion(region: Region): Destination[] {
  return destinations.filter((d) => d.region === region);
}

/* ------------------------------- Packages -------------------------------- */

export function getPackages(): Package[] {
  return packages;
}

export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getFeaturedPackages(limit?: number): Package[] {
  const list = packages.filter((p) => p.featured);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getPackagesByRegion(region: Region): Package[] {
  return packages.filter((p) => p.region === region);
}

/** Similar packages: same region or category, excluding the current one. */
export function getSimilarPackages(pkg: Package, limit = 3): Package[] {
  return packages
    .filter(
      (p) =>
        p.slug !== pkg.slug &&
        (p.region === pkg.region || p.category === pkg.category)
    )
    .slice(0, limit);
}

/* -------------------------------- Offers --------------------------------- */

export function getOffers(): Offer[] {
  return offers;
}

/* ------------------------------- Reviews --------------------------------- */

export function getReviews(): Review[] {
  return reviews;
}

export function getReviewsByPackage(packageId: string): Review[] {
  return reviews.filter((r) => r.packageId === packageId);
}

/** Highest-rated reviews for the homepage testimonial carousel. */
export function getFeaturedReviews(limit?: number): Review[] {
  const list = [...reviews].sort((a, b) => b.rating - a.rating);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

/* ------------------------------- Blog posts ------------------------------ */

export function getBlogPosts(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getLatestBlogPosts(limit = 3): BlogPost[] {
  return getBlogPosts().slice(0, limit);
}

/* --------------------- Phase 2: package detail data ---------------------- */

export function getPackageItinerary(packageId: string): ItineraryDay[] {
  return itineraries
    .filter((d) => d.packageId === packageId)
    .sort((a, b) => a.dayNumber - b.dayNumber);
}

export function getPackageInclusions(packageId: string): {
  included: PackageInclusion[];
  excluded: PackageInclusion[];
} {
  const rows = inclusions.filter((i) => i.packageId === packageId);
  return {
    included: rows.filter((i) => i.type === "included"),
    excluded: rows.filter((i) => i.type === "excluded"),
  };
}

export function getPackageAddons(packageId: string): PackageAddon[] {
  return addons.filter((a) => a.packageId === packageId);
}

export function getPackageAvailability(packageId: string): AvailabilityDay[] {
  return availability.filter((a) => a.packageId === packageId);
}

export function getPackageQA(packageId: string): QA[] {
  return packageQA
    .filter((q) => q.packageId === packageId)
    .sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
}

/* ----------------------- Phase 2: destinations --------------------------- */

export function getDestinationWeather(destination: Destination): MonthlyWeather[] {
  return destination.weather ?? monthlyWeather(destination.region);
}

/** Nearest destinations by straight-line lat/lng distance, excluding self. */
export function getNearbyDestinations(
  destination: Destination,
  limit = 3
): Destination[] {
  return destinations
    .filter((d) => d.slug !== destination.slug)
    .map((d) => ({
      d,
      dist:
        (d.lat - destination.lat) ** 2 + (d.lng - destination.lng) ** 2,
    }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, limit)
    .map((x) => x.d);
}

/** Packages whose region matches this destination's region. */
export function getToursForDestination(
  destination: Destination,
  limit?: number
): Package[] {
  const list = packages.filter((p) => p.region === destination.region);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

/* ------------------------------- Hotels ---------------------------------- */

export function getHotels(): Hotel[] {
  return hotels;
}

export function getHotelBySlug(slug: string): Hotel | undefined {
  return hotels.find((h) => h.slug === slug);
}

export function getHotelsByDestination(destSlug: string): Hotel[] {
  return hotels.filter((h) => h.destination === destSlug);
}

export function getHotelRoomTypes(hotelId: string): HotelRoomType[] {
  return hotelRoomTypes.filter((r) => r.hotelId === hotelId);
}

export function getHotelAvailability(hotelId: string): HotelAvailabilityDay[] {
  return hotelAvailability.filter((a) => a.hotelId === hotelId);
}

export function getReviewsByHotel(hotelId: string): Review[] {
  return hotelReviews.filter((r) => r.hotelId === hotelId);
}

/** Nearest hotels to a hotel (same destination first, then by distance). */
export function getNearbyHotels(hotel: Hotel, limit = 3): Hotel[] {
  return hotels
    .filter((h) => h.slug !== hotel.slug)
    .map((h) => ({
      h,
      dist: (h.lat - hotel.lat) ** 2 + (h.lng - hotel.lng) ** 2,
    }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, limit)
    .map((x) => x.h);
}

/* ------------------------------- Flights --------------------------------- */

export function getFlights(): Flight[] {
  return flights;
}

export function getAirports(): Airport[] {
  return airports;
}

/** Flights matching an optional origin/destination IATA filter. */
export function searchFlights(originIata?: string, destIata?: string): Flight[] {
  return flights.filter(
    (f) =>
      (!originIata || f.originIata === originIata) &&
      (!destIata || f.destIata === destIata)
  );
}

/* ------------------------------ Food stops ------------------------------- */

export function getFoodStops(): FoodStop[] {
  return foodStops;
}
