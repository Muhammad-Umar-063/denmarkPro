# VisitDenmark Pro — Demo

A clickable, realistic **demo** of a Denmark tourism & tour‑booking platform.
Built to show the look, feel and flow of the product. **This is a demo, not
production** — there is **no backend, no database, and payments are mocked.**

> **All four phases are complete.** The site is end-to-end clickable: browse →
> book → mock-pay → confirmation (with PDF voucher) → see it in your dashboard →
> manage it in admin. Accounts, bookings, wishlist, reviews and admin edits all
> persist in the browser via localStorage. **Payments and all external APIs are
> fully mocked.**

## Demo accounts

Sign up creates a new account instantly (stored in your browser), or use a
seeded account:

| Role  | Email                          | Password   |
| ----- | ------------------------------ | ---------- |
| Admin | `admin@visitdenmarkpro.demo`   | `demo1234` |
| User  | `freja@example.com`            | `demo1234` |

The admin account unlocks `/admin` (analytics, content, bookings, users).
Use **"Reset demo data"** (in the footer) to wipe localStorage and restore the
seed — including these accounts and sample bookings.

---

## Run it

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**. No environment variables or API keys are
needed.

> ⚠️ **Run with `npm run dev`.** This project folder name contains spaces
> (`denmark site demo`), and Next.js's *production* server (`npm run build` +
> `npm start`) has a known webpack bug that fails to load chunks from paths with
> spaces. The dev server is unaffected and is the intended way to view the demo.
> The production build itself compiles, type‑checks and lints cleanly — it runs
> fine from any folder **without** spaces in its path (e.g. `visitdenmark-pro`).

---

## What's in these phases

**Phase 4 — accounts, booking flow, dashboards & admin**

- **Auth** (`/login`, `/signup`) — mock email/password handled entirely in the
  browser (Zustand + localStorage). Social buttons are present but labelled
  "demo — not connected". `/dashboard` and `/admin` are route-guarded.
- **Booking flow** (`/book`) — a 6-step wizard (selection → customize →
  traveler details → review → **mock payment** → confirmation) with a progress
  bar, a 25% VAT line, a deposit option, a simulated card form + MobilePay /
  Dankort / PayPal / Apple Pay / Google Pay buttons, a "simulate failure" link,
  a **client-side PDF voucher** (jsPDF), and a confirmation-email preview modal.
- **User dashboard** (`/dashboard`) — bookings (cancel / voucher), wishlist
  (heart toggle on every card), reviews, profile settings (with a UI-only 2FA
  toggle), and loyalty points.
- **Admin** (`/admin`, admin-only) — analytics with **recharts** (revenue,
  bookings by package, top destinations, conversion funnel), content management
  (publish/archive/create with SEO fields, persisted to localStorage), booking
  management (status filters, manual create, assign guide, **CSV export**), and
  user management (toggle admin / suspend).
- **About / Contact / FAQs** — real pages; the contact form stores messages in
  localStorage.

**Phase 3 — hotels, flights, map & search**

- **Hotels** (`/hotels` + 24 detail pages) — search bar (destination, dates,
  guests, rooms), a filter sidebar (type, stars, price, amenities, distance,
  guest rating), sort, and **grid / list / map** views. Detail pages have a
  gallery, room types, amenities, house rules, a Leaflet location map with
  nearby attractions, guest reviews and a booking widget.
- **Flights** (`/flights`) — trip type, IATA autocomplete, dates, passengers &
  cabin; results with airline badges, sort, filters (stops, departure time,
  price, airline), a cheapest-fares price strip, and a select side-panel that
  hands off to booking. Clearly labelled demo data.
- **Interactive map** (`/map`) — full-screen Leaflet/OpenStreetMap with
  **clustered markers** (leaflet.markercluster), type-specific pins and
  layer toggles (Tours · Hotels · Attractions · Food · Transport). A **Map
  View** toggle also appears on the tours and hotels listings.
- **Global search** — header autocomplete (Fuse.js) with categorized,
  typo-tolerant results and trending searches; Enter opens a `/search` page.
- **24 hotels** (room types, ~70 days availability, 53 reviews) and **40
  flights** across 11 airports, all mocked locally.

**Phase 2 — tours, packages & destinations**

- **Tours / Packages listing** (`/tours`, `/packages`) — grid & list views, a
  filter sidebar (duration, price slider, category, region, group, difficulty,
  season), sorting, and **URL-encoded filters** (shareable, no full reload).
- **Tour detail** (`/tours/[slug]`) — photo gallery with lightbox, overview
  bar, day-by-day itinerary accordion, included/excluded checklist, a
  **Leaflet/OpenStreetMap** meeting-point map, a colour-coded availability
  calendar, a live pricing breakdown with add-ons, a sticky "Book This Package"
  CTA, similar tours, reviews with category sub-ratings, Q&A, and share buttons.
- **Destinations** (`/destinations` + 16 detail pages) — region search/filter,
  weather widget, attractions with map pins, available tours, photo gallery,
  Leaflet map, local tips and nearby destinations.
- **12 tour packages** and **16 destinations** with full seed data (itineraries,
  inclusions, add-ons, ~70 days of availability, reviews, Q&A, attractions).

**Phase 1 — homepage & foundation**

- **Homepage** with: hero image carousel + a tabbed search widget (destination,
  date range, travelers), featured tour packages, popular destinations, a “why
  choose us” trust band, special offers, a rotating reviews carousel, travel
  blog teasers, and a newsletter signup.
- **Sticky header** with primary nav, a (Phase 3) search bar, language switcher
  (DA/EN/DE/FR — UI only), currency switcher (DKK/EUR/USD/GBP, with live demo
  conversion) and Login / Sign Up.
- **Footer** with link columns, social icons, partner logos, and a **“Reset demo
  data”** action.
- A persistent **DEMO ribbon** and a **GDPR cookie banner** (your choice is
  stored in the browser).
- Every other linked route (Tours, Hotels, Login, individual tour/destination
  pages, etc.) shows a graceful, data‑aware placeholder so nothing 404s during a
  walkthrough.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript** + **Tailwind CSS**
- **shadcn/ui** (Radix) components + **lucide-react** icons
- **embla-carousel** for carousels, **Zustand** (added now, used from Phase 4)
- **No** database, backend, payment SDK, or paid third‑party API.

## How data & state work

- **Content** (destinations, packages, offers, reviews, blog posts) lives as
  typed seed modules in [`src/data`](src/data) and is read **only** through the
  getters in [`src/lib/data.ts`](src/lib/data.ts). That single seam is where a
  real API/CMS can be plugged in later without touching any component.
- **User state** (currency/language prefs, cookie consent, newsletter email —
  and, in later phases, accounts, bookings, wishlist) is stored in the browser's
  **`localStorage`**. It survives refresh and is private to your browser.
- **Reset demo data**: use the link in the footer to clear all demo state and
  start fresh (it removes every `vdp…` key from `localStorage`).
- **Images** are illustrative placeholders from Unsplash, centralized in
  [`src/lib/images.ts`](src/lib/images.ts) so production can swap in licensed
  Denmark photography in one place.

## Project structure

```
src/
  app/                 # App Router pages (homepage + placeholder routes)
  components/
    ui/                # shadcn/ui primitives (Radix)
    common/            # Container, SectionHeading, RatingStars, PriceDisplay, Logo …
    cards/             # PackageCard, DestinationCard, ReviewCard, OfferCard, BlogCard
    layout/            # Header, Footer, DemoRibbon, CookieBanner, switchers
    home/              # the 8 homepage sections
    providers.tsx      # currency + language context (localStorage-backed)
  data/                # typed seed modules + types.ts
  lib/                 # data.ts (getters), format.ts, images.ts, site-config.ts, utils.ts
```

## Notes for the client

- This is a **functional demo on sample data** — it shows exactly how the real
  product will look and behave.
- **No backend or database is connected.** Content is built‑in sample data; any
  account or booking data you create is saved **only in your browser**.
- **Payments will be simulated** (no real charge) — production wires in
  Stripe + MobilePay + Dankort.
- **Hotels & flights will use sample inventory** — production connects to
  Booking.com / Skyscanner‑type APIs.
- **Maps** will use free OpenStreetMap; production can switch to Mapbox/Google.
