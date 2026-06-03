import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin, Star, ClipboardList } from "lucide-react";

import { Container } from "@/components/common/container";
import { HotelCard } from "@/components/hotels/hotel-card";
import { HotelBooking } from "@/components/hotels/hotel-booking";
import { AmenityIcon } from "@/components/hotels/amenity-icon";
import { ReviewCard } from "@/components/cards/review-card";
import { TourGallery } from "@/components/tours/tour-gallery";
import { Map } from "@/components/map/map";
import type { MapMarker } from "@/components/map/map-types";
import {
  getHotelBySlug,
  getHotels,
  getHotelRoomTypes,
  getReviewsByHotel,
  getNearbyHotels,
  getDestinationBySlug,
} from "@/lib/data";

export function generateStaticParams() {
  return getHotels().map((h) => ({ slug: h.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const h = getHotelBySlug(params.slug);
  return h ? { title: h.name, description: h.description } : { title: "Hotel" };
}

function SubRatingBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold text-danish-navy">
          {value.toFixed(1)}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-danish-red"
          style={{ width: `${(value / 10) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function HotelDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const hotel = getHotelBySlug(params.slug);
  if (!hotel) notFound();

  const roomTypes = getHotelRoomTypes(hotel.slug);
  const reviews = getReviewsByHotel(hotel.slug);
  const nearby = getNearbyHotels(hotel, 3);
  const destination = getDestinationBySlug(hotel.destination);
  const attractions = destination?.attractions ?? [];

  const clamp = (n: number) => Math.max(0, Math.min(10, Math.round(n * 10) / 10));
  const subRatings = [
    { label: "Cleanliness", value: clamp(hotel.guestRating + 0.2) },
    { label: "Comfort", value: clamp(hotel.guestRating) },
    { label: "Location", value: clamp(hotel.guestRating - 0.3) },
    { label: "Staff", value: clamp(hotel.guestRating + 0.1) },
  ];

  const markers: MapMarker[] = [
    {
      id: hotel.slug,
      lat: hotel.lat,
      lng: hotel.lng,
      title: hotel.name,
      type: "hotel",
      description: `${hotel.type} · ${hotel.starRating}★`,
    },
    ...attractions.map((a, i) => ({
      id: `attr-${i}`,
      lat: a.lat,
      lng: a.lng,
      title: a.name,
      type: "attraction" as const,
      description: a.description,
    })),
  ];

  return (
    <Container className="py-8">
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-danish-red">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/hotels" className="hover:text-danish-red">
          Hotels
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-danish-navy">{hotel.name}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-danish-navy">
              {hotel.type}
            </span>
            <span className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: hotel.starRating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-danish-navy sm:text-4xl">
            {hotel.name}
          </h1>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {destination ? `${destination.name} · ` : ""}
            {hotel.distanceFromCenterKm} km from centre
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-xl rounded-bl-none bg-danish-navy px-3 py-2 text-lg font-bold text-white">
            {hotel.guestRating.toFixed(1)}
          </span>
          <div className="text-sm">
            <p className="font-semibold text-danish-navy">
              {hotel.guestRating >= 9
                ? "Superb"
                : hotel.guestRating >= 8
                  ? "Excellent"
                  : "Very good"}
            </p>
            <p className="text-muted-foreground">{reviews.length} reviews</p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <TourGallery images={hotel.images} title={hotel.name} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              About this stay
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {hotel.description}
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              Amenities
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {hotel.amenities.map((a) => (
                <div
                  key={a}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2.5 text-sm font-medium text-danish-navy"
                >
                  <AmenityIcon name={a} className="h-4 w-4 text-danish-red" />
                  {a}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              Room types
            </h2>
            <div className="mt-4 space-y-3">
              {roomTypes.map((r) => (
                <div
                  key={r.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4"
                >
                  <div>
                    <p className="font-heading font-bold text-danish-navy">
                      {r.name} Room
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Sleeps {r.capacity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-danish-navy">
                      {/* price shown in selected currency by the booking widget; here static DKK label */}
                      <span className="font-heading text-lg">
                        {r.priceDkk.toLocaleString("da-DK")} kr
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">per night</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-danish-navy">
              <ClipboardList className="h-6 w-6 text-danish-red" />
              House rules
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {hotel.houseRules.map((rule, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground"
                >
                  {rule}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              Location
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-danish-red" />
              {destination
                ? `Near ${destination.name}'s top attractions`
                : "On the map"}
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <Map
                center={[hotel.lat, hotel.lng]}
                zoom={13}
                height="380px"
                markers={markers}
              />
            </div>
          </section>

          <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-heading text-2xl font-bold text-danish-navy">
                Guest reviews
              </h2>
              <div className="flex items-center gap-2">
                <span className="rounded-xl rounded-bl-none bg-danish-navy px-3 py-2 text-lg font-bold text-white">
                  {hotel.guestRating.toFixed(1)}
                </span>
                <p className="text-sm text-muted-foreground">
                  {reviews.length} reviews
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2">
              {subRatings.map((s) => (
                <SubRatingBar key={s.label} label={s.label} value={s.value} />
              ))}
            </div>
            {reviews.length > 0 && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {reviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            )}
          </section>
        </div>

        <aside>
          <div className="lg:sticky lg:top-24">
            <HotelBooking hotel={hotel} roomTypes={roomTypes} />
          </div>
        </aside>
      </div>

      {nearby.length > 0 && (
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-bold text-danish-navy">
            Other stays you may like
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
