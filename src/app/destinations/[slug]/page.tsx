import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Lightbulb, MapPin, CloudSun } from "lucide-react";

import { Container } from "@/components/common/container";
import { PackageCard } from "@/components/cards/package-card";
import { DestinationCard } from "@/components/cards/destination-card";
import { Map } from "@/components/map/map";
import { TourGallery } from "@/components/tours/tour-gallery";
import { WeatherWidget } from "@/components/destinations/weather-widget";
import type { MapMarker } from "@/components/map/map-types";
import {
  getDestinationBySlug,
  getDestinations,
  getDestinationWeather,
  getToursForDestination,
  getNearbyDestinations,
} from "@/lib/data";

export function generateStaticParams() {
  return getDestinations().map((d) => ({ slug: d.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const d = getDestinationBySlug(params.slug);
  return d
    ? { title: d.name, description: d.shortDesc }
    : { title: "Destination" };
}

export default function DestinationDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const dest = getDestinationBySlug(params.slug);
  if (!dest) notFound();

  const weather = getDestinationWeather(dest);
  const tours = getToursForDestination(dest);
  const nearby = getNearbyDestinations(dest, 4);
  const attractions = dest.attractions ?? [];
  const tips = dest.localTips ?? [];
  const gallery = [dest.heroImage, ...dest.gallery];

  const markers: MapMarker[] = [
    {
      id: "center",
      lat: dest.lat,
      lng: dest.lng,
      title: dest.name,
      type: "pin",
      description: dest.shortDesc,
    },
    ...attractions.map((a, i) => ({
      id: `attr-${i}`,
      lat: a.lat,
      lng: a.lng,
      title: a.name,
      type: "attraction" as const,
      description: a.description,
      image: a.photo,
    })),
  ];

  return (
    <article>
      {/* Hero */}
      <div className="relative flex min-h-[52vh] items-end overflow-hidden">
        <Image
          src={dest.heroImage}
          alt={dest.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-danish-navy/90 via-danish-navy/40 to-danish-navy/20" />
        <Container className="relative pb-10 pt-24 text-white">
          <nav className="flex items-center gap-1.5 text-sm text-white/80">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/destinations" className="hover:text-white">
              Destinations
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">{dest.name}</span>
          </nav>
          <p className="mt-4 flex items-center gap-1.5 text-sm font-medium text-danish-sky-light">
            <MapPin className="h-4 w-4" />
            {dest.region}
          </p>
          <h1 className="mt-1 font-heading text-4xl font-extrabold sm:text-5xl">
            {dest.name}
          </h1>
          <p className="mt-3 max-w-2xl text-white/90">{dest.shortDesc}</p>
        </Container>
      </div>

      <Container className="space-y-14 py-12">
        {/* About + weather */}
        <section className="grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              About {dest.name}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {dest.longDesc}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h3 className="flex items-center gap-2 font-heading text-base font-bold text-danish-navy">
              <CloudSun className="h-5 w-5 text-danish-red" />
              Average weather
            </h3>
            <p className="mb-3 mt-1 text-xs text-muted-foreground">
              Monthly highs &amp; lows (demo data)
            </p>
            <WeatherWidget weather={weather} />
          </div>
        </section>

        {/* Attractions */}
        {attractions.length > 0 && (
          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              Top attractions
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {attractions.map((a, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={a.photo}
                      alt={a.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-danish-navy">
                      {a.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {a.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Map */}
        <section>
          <h2 className="font-heading text-2xl font-bold text-danish-navy">
            {dest.name} on the map
          </h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-border">
            <Map center={[dest.lat, dest.lng]} zoom={12} height="420px" markers={markers} />
          </div>
        </section>

        {/* Available tours */}
        {tours.length > 0 && (
          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              Tours visiting {dest.name}
            </h2>
            <p className="mt-1 text-muted-foreground">
              Experiences in the {dest.region} region.
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tours.slice(0, 6).map((p) => (
                <PackageCard key={p.id} pkg={p} />
              ))}
            </div>
          </section>
        )}

        {/* Gallery */}
        <section>
          <h2 className="mb-4 font-heading text-2xl font-bold text-danish-navy">
            Photo gallery
          </h2>
          <TourGallery images={gallery} title={dest.name} />
        </section>

        {/* Local tips */}
        {tips.length > 0 && (
          <section>
            <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-danish-navy">
              <Lightbulb className="h-6 w-6 text-danish-red" />
              Local tips
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {tips.map((tip, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-danish-sky-soft text-xs font-bold text-danish-sky">
                    {i + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Nearby */}
        {nearby.length > 0 && (
          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              Nearby destinations
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {nearby.map((d) => (
                <DestinationCard key={d.id} destination={d} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </article>
  );
}
