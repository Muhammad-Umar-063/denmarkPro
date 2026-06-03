import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Heart,
  ShieldCheck,
  Sparkles,
  Users,
  MapPin,
  Star,
  Search,
  Calendar,
  Plane,
  Leaf,
  HandHeart,
  ChevronRight,
} from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { img, PHOTOS } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, mission and values behind VisitDenmark Pro — a demo platform for curated Danish travel.",
};

const STATS = [
  { icon: Users, value: "10,000+", label: "Happy travelers" },
  { icon: Compass, value: "12", label: "Curated tours" },
  { icon: MapPin, value: "16", label: "Destinations" },
  { icon: Star, value: "4.8", label: "Average rating" },
];

const STEPS = [
  {
    icon: Search,
    title: "Discover",
    body: "Browse hand-picked tours, hotels and destinations across Denmark — filter by region, season, budget and travel style.",
  },
  {
    icon: Calendar,
    title: "Book in minutes",
    body: "Pick your dates, add travelers and extras, then check out with our simulated payment flow. Everything saves to your account.",
  },
  {
    icon: Plane,
    title: "Travel beautifully",
    body: "Get your voucher, manage bookings from the dashboard, and earn loyalty points on every adventure you take.",
  },
];

const VALUES = [
  {
    icon: Heart,
    title: "Made with care",
    body: "Every itinerary is curated by people who love Denmark — no endless lists, just journeys worth taking.",
  },
  {
    icon: ShieldCheck,
    title: "Honest & transparent",
    body: "Clear pricing, no hidden fees, and an easy cancellation policy. What you see is what you book.",
  },
  {
    icon: Leaf,
    title: "Travel that respects",
    body: "We favour local guides, slow travel and experiences that give back to the communities you visit.",
  },
  {
    icon: Sparkles,
    title: "Effortlessly modern",
    body: "A fast, friendly platform that puts the joy back into planning — from your phone or your desk.",
  },
  {
    icon: HandHeart,
    title: "Real support",
    body: "Friendly humans, sensible answers, and help when plans change. Travel should feel reassuring.",
  },
  {
    icon: Users,
    title: "Built for everyone",
    body: "Solo wanderers, couples, families and groups — there's a Denmark trip here shaped around how you travel.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero band */}
      <section className="bg-danish-cream">
        <Container className="py-16 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-danish-red">
                About us
              </span>
              <h1 className="font-heading text-4xl font-extrabold leading-tight text-danish-navy sm:text-5xl">
                Denmark, discovered beautifully.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                VisitDenmark Pro is a modern travel companion for exploring the
                kingdom — from the painted facades of Nyhavn to wind-swept North
                Sea coastlines and the world&apos;s best new-Nordic kitchens. We
                bring curated tours, characterful hotels and seamless bookings
                together in one warm, easy place.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/tours">
                    Explore tours
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/destinations">Browse destinations</Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border shadow-soft">
                <Image
                  src={img(PHOTOS.city[0], 800)}
                  alt="Colourful waterfront houses in Copenhagen"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl border border-border shadow-soft">
                <Image
                  src={img(PHOTOS.coast[0], 800)}
                  alt="Lighthouse on the Danish coast"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-border shadow-soft">
              <Image
                src={img(PHOTOS.nature[0], 1200)}
                alt="Open Danish landscape"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
            <div>
              <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-danish-red">
                Our mission
              </span>
              <h2 className="font-heading text-3xl font-bold text-danish-navy sm:text-4xl">
                Make great Danish travel feel simple
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Planning a trip should be as enjoyable as the trip itself. We
                started VisitDenmark Pro to cut through the noise of generic
                booking sites — replacing endless tabs and fine print with a
                hand-curated collection you can actually trust.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                From a long weekend in Copenhagen to a fortnight tracing the
                Jutland coast, every experience here is chosen for its character,
                value and sense of place. Our promise is small but serious: show
                you the real Denmark, and make it effortless to go.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="bg-danish-navy py-14 text-white sm:py-16">
        <Container>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <Icon className="h-6 w-6 text-danish-sky" />
                </span>
                <p className="font-heading text-3xl font-extrabold sm:text-4xl">
                  {value}
                </p>
                <p className="mt-1 text-sm text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="Three steps to your Denmark trip"
            description="From first idea to boarding pass, we keep the whole journey light and clear."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <div
                key={title}
                className="relative rounded-2xl border border-border bg-card p-7 shadow-soft"
              >
                <span className="absolute right-6 top-6 font-heading text-4xl font-extrabold text-danish-red-soft">
                  {i + 1}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-danish-red-soft text-danish-red">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-danish-navy">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values / why us */}
      <section className="bg-danish-cream py-16 sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Why VisitDenmark Pro"
            title="What we stand for"
            description="A handful of principles that shape every tour, page and policy."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-danish-navy-soft text-danish-navy">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-danish-navy">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Demo note */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-dashed border-danish-red/40 bg-danish-red-soft/50 p-8 text-center">
            <span className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl bg-white text-danish-red shadow-soft">
              <Sparkles className="h-5 w-5" />
            </span>
            <h3 className="font-heading text-xl font-bold text-danish-navy">
              A friendly note: this is a demo
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              VisitDenmark Pro is a portfolio demo build. There is no real
              backend — accounts, bookings and saved trips live entirely in your
              browser via local storage, and all payments are simulated. Feel
              free to sign up, book a tour and explore everything; nothing leaves
              your device.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href="/tours">Start exploring</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
