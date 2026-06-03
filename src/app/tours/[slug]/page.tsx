import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Check,
  X,
  Clock,
  Users,
  Mountain,
  Languages,
  MapPin,
  Plane,
  Utensils,
  BedDouble,
  ChevronRight,
  HelpCircle,
} from "lucide-react";

import { Container } from "@/components/common/container";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/common/rating-stars";
import { PackageCard } from "@/components/cards/package-card";
import { ReviewCard } from "@/components/cards/review-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Map } from "@/components/map/map";
import { TourGallery } from "@/components/tours/tour-gallery";
import { TourBooking } from "@/components/tours/tour-booking";
import { ShareButtons } from "@/components/tours/share-buttons";
import {
  getPackageBySlug,
  getPackages,
  getPackageItinerary,
  getPackageInclusions,
  getPackageAddons,
  getPackageAvailability,
  getPackageQA,
  getReviewsByPackage,
  getSimilarPackages,
} from "@/lib/data";

export function generateStaticParams() {
  return getPackages().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const pkg = getPackageBySlug(params.slug);
  return pkg
    ? { title: pkg.title, description: pkg.summary }
    : { title: "Tour" };
}

function StatTile({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-danish-red-soft text-danish-red">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-semibold text-danish-navy">
          {value}
        </p>
      </div>
    </div>
  );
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
          style={{ width: `${(value / 5) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function TourDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const pkg = getPackageBySlug(params.slug);
  if (!pkg) notFound();

  const itinerary = getPackageItinerary(pkg.slug);
  const { included, excluded } = getPackageInclusions(pkg.slug);
  const addons = getPackageAddons(pkg.slug);
  const availability = getPackageAvailability(pkg.slug);
  const qa = getPackageQA(pkg.slug);
  const reviews = getReviewsByPackage(pkg.slug);
  const similar = getSimilarPackages(pkg, 3);
  const gallery = [pkg.coverImage, ...pkg.gallery];

  const clamp = (n: number) => Math.max(0, Math.min(5, Math.round(n * 10) / 10));
  const subRatings = [
    { label: "Guide", value: clamp(pkg.rating + 0.1) },
    { label: "Value for money", value: clamp(pkg.rating - 0.2) },
    { label: "Organisation", value: clamp(pkg.rating) },
    { label: "Comfort", value: clamp(pkg.rating - 0.1) },
  ];

  const mp = pkg.meetingPoint;

  return (
    <Container className="py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-danish-red">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/tours" className="hover:text-danish-red">
          Tours
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-danish-navy">{pkg.title}</span>
      </nav>

      {/* Title row */}
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-danish-red text-white hover:bg-danish-red">
              {pkg.category}
            </Badge>
            <Badge variant="secondary">{pkg.region}</Badge>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-danish-navy sm:text-4xl">
            {pkg.title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <RatingStars value={pkg.rating} count={pkg.reviewCount} size="sm" />
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              Departs {pkg.departureCity}
            </span>
          </div>
        </div>
        <ShareButtons title={pkg.title} path={`/tours/${pkg.slug}`} />
      </div>

      {/* Gallery */}
      <div className="mt-6">
        <TourGallery images={gallery} title={pkg.title} />
      </div>

      {/* Main + sidebar */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-12">
          {/* Overview bar */}
          <section>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <StatTile
                icon={Clock}
                label="Duration"
                value={`${pkg.durationDays} days / ${pkg.durationNights} nights`}
              />
              <StatTile
                icon={Users}
                label="Group size"
                value={`Up to ${pkg.maxGroupSize ?? 16} · ${pkg.groupType}`}
              />
              <StatTile
                icon={Mountain}
                label="Difficulty"
                value={pkg.difficulty}
              />
              <StatTile
                icon={Languages}
                label="Languages"
                value={(pkg.languages ?? ["English"]).join(", ")}
              />
              <StatTile
                icon={Plane}
                label="Departure city"
                value={pkg.departureCity ?? "Copenhagen"}
              />
              <StatTile icon={MapPin} label="Season" value={pkg.season} />
            </div>
          </section>

          {/* About */}
          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              About this tour
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {pkg.summary}
            </p>
            <h3 className="mt-6 font-heading text-lg font-bold text-danish-navy">
              Tour highlights
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-danish-red" />
                  <span className="text-muted-foreground">{h}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Itinerary */}
          {itinerary.length > 0 && (
            <section>
              <h2 className="font-heading text-2xl font-bold text-danish-navy">
                Day-by-day itinerary
              </h2>
              <Accordion
                type="single"
                collapsible
                defaultValue="day-1"
                className="mt-4"
              >
                {itinerary.map((day) => (
                  <AccordionItem key={day.dayNumber} value={`day-${day.dayNumber}`}>
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="flex items-center gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-danish-navy text-sm font-bold text-white">
                          {day.dayNumber}
                        </span>
                        <span className="font-semibold text-danish-navy">
                          {day.title}
                        </span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-11">
                        <p className="text-muted-foreground">
                          {day.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-3 text-xs">
                          {day.meals.length > 0 && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-medium text-danish-navy">
                              <Utensils className="h-3.5 w-3.5 text-danish-red" />
                              {day.meals.join(", ")}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-medium text-danish-navy">
                            <BedDouble className="h-3.5 w-3.5 text-danish-red" />
                            {day.accommodation}
                          </span>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}

          {/* Inclusions */}
          <section>
            <h2 className="font-heading text-2xl font-bold text-danish-navy">
              What&apos;s included
            </h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <ul className="space-y-2">
                {included.map((i, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-danish-navy">{i.text}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {excluded.map((i, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-secondary text-muted-foreground">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span>{i.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Meeting point map */}
          {mp && (
            <section>
              <h2 className="font-heading text-2xl font-bold text-danish-navy">
                Meeting point
              </h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-danish-red" />
                {mp.name}
                {mp.address ? ` · ${mp.address}` : ""}
              </p>
              <div className="mt-4 overflow-hidden rounded-2xl border border-border">
                <Map
                  center={[mp.lat, mp.lng]}
                  zoom={14}
                  height="360px"
                  markers={[
                    {
                      id: "meeting",
                      lat: mp.lat,
                      lng: mp.lng,
                      title: mp.name,
                      type: "tour",
                      description: `Meeting point for ${pkg.title}`,
                    },
                  ]}
                />
              </div>
            </section>
          )}

          {/* Reviews */}
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-heading text-2xl font-bold text-danish-navy">
                Traveler reviews
              </h2>
              <div className="flex items-center gap-2">
                <span className="font-heading text-3xl font-extrabold text-danish-navy">
                  {pkg.rating.toFixed(1)}
                </span>
                <div>
                  <RatingStars value={pkg.rating} showValue={false} size="sm" />
                  <p className="text-xs text-muted-foreground">
                    {pkg.reviewCount} reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2">
              {subRatings.map((s) => (
                <SubRatingBar key={s.label} label={s.label} value={s.value} />
              ))}
            </div>

            {reviews.length > 0 && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {reviews.slice(0, 4).map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            )}
          </section>

          {/* Q&A */}
          {qa.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-danish-navy">
                <HelpCircle className="h-6 w-6 text-danish-red" />
                Questions &amp; answers
              </h2>
              <Accordion type="single" collapsible className="mt-4">
                {qa.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger className="text-left font-semibold text-danish-navy hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-muted-foreground">{item.answer}</p>
                      <p className="mt-2 text-xs text-muted-foreground/70">
                        Asked by {item.askedBy}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:pb-0">
          <div className="lg:sticky lg:top-24">
            <TourBooking
              pkg={pkg}
              addons={addons}
              availability={availability}
            />
          </div>
        </aside>
      </div>

      {/* Similar */}
      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-bold text-danish-navy">
            Similar tours you may like
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
