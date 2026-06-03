"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { format, differenceInCalendarDays } from "date-fns";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Loader2,
  Download,
  Mail,
  PartyPopper,
  ShieldCheck,
  Minus,
  Plus,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCurrency } from "@/components/providers";
import { useCurrentUser, useAuth } from "@/store/auth";
import { useBookings } from "@/store/bookings";
import type { Booking, BookingAddon, BookingType } from "@/store/types";
import {
  getPackageBySlug,
  getPackageAddons,
  getHotelBySlug,
  getHotelRoomTypes,
  getFlights,
} from "@/lib/data";
import { airportByIata } from "@/data/airports";
import { formatPrice } from "@/lib/format";
import { downloadVoucher } from "@/lib/voucher";
import { cn } from "@/lib/utils";

const STEPS = [
  "Selection",
  "Customize",
  "Travelers",
  "Review",
  "Payment",
  "Done",
];

const PAYMENT_METHODS = [
  "Card",
  "MobilePay",
  "Dankort",
  "PayPal",
  "Apple Pay",
  "Google Pay",
];

interface Draft {
  type: BookingType;
  itemSlug: string;
  title: string;
  image?: string;
  subtitle: string;
  perUnitDkk: number;
  childPriceDkk: number;
  unitLabel: string; // "per person" | "per night"
  startDate?: string;
  endDate?: string;
  nights: number;
  availableAddons: { id: string; name: string; priceDkk: number }[];
  roomTypes?: { name: string; priceDkk: number; capacity: number }[];
}

function buildDraft(params: URLSearchParams): Draft | null {
  const pkgSlug = params.get("package");
  const hotelSlug = params.get("hotel");
  const flightId = params.get("flight");

  if (pkgSlug) {
    const pkg = getPackageBySlug(pkgSlug);
    if (!pkg) return null;
    const disc = pkg.childDiscountPct ?? 25;
    return {
      type: "tour",
      itemSlug: pkg.slug,
      title: pkg.title,
      image: pkg.coverImage,
      subtitle: `${pkg.durationDays} days · ${pkg.region}`,
      perUnitDkk: pkg.basePriceDkk,
      childPriceDkk: Math.round(pkg.basePriceDkk * (1 - disc / 100)),
      unitLabel: "per person",
      startDate: params.get("date") ?? undefined,
      nights: 0,
      availableAddons: getPackageAddons(pkg.slug).map((a) => ({
        id: a.id,
        name: a.name,
        priceDkk: a.priceDkk,
      })),
    };
  }

  if (hotelSlug) {
    const hotel = getHotelBySlug(hotelSlug);
    if (!hotel) return null;
    const rooms = getHotelRoomTypes(hotel.slug);
    const from = params.get("from") ?? undefined;
    const to = params.get("to") ?? undefined;
    const nights =
      from && to
        ? Math.max(1, differenceInCalendarDays(new Date(to), new Date(from)))
        : 2;
    return {
      type: "hotel",
      itemSlug: hotel.slug,
      title: hotel.name,
      image: hotel.images[0],
      subtitle: `${hotel.type} · ${hotel.starRating}★`,
      perUnitDkk: hotel.pricePerNightDkk,
      childPriceDkk: 0,
      unitLabel: "per night",
      startDate: from,
      endDate: to,
      nights,
      availableAddons: [
        { id: "breakfast", name: "Breakfast buffet (per stay)", priceDkk: 180 },
        { id: "parking", name: "Private parking", priceDkk: 150 },
        { id: "late", name: "Late checkout (2pm)", priceDkk: 250 },
      ],
      roomTypes: rooms.map((r) => ({
        name: r.name,
        priceDkk: r.priceDkk,
        capacity: r.capacity,
      })),
    };
  }

  if (flightId) {
    const flight = getFlights().find((f) => f.id === flightId);
    if (!flight) return null;
    const o = airportByIata(flight.originIata);
    const d = airportByIata(flight.destIata);
    return {
      type: "flight",
      itemSlug: flight.id,
      title: `${o?.city ?? flight.originIata} → ${d?.city ?? flight.destIata}`,
      subtitle: `${flight.airline} · ${flight.cabin}`,
      perUnitDkk: flight.priceDkk,
      childPriceDkk: flight.priceDkk,
      unitLabel: "per passenger",
      nights: 0,
      availableAddons: [
        { id: "bag", name: "Checked bag (23kg)", priceDkk: 250 },
        { id: "legroom", name: "Extra legroom seat", priceDkk: 180 },
        { id: "flex", name: "Flexible ticket", priceDkk: 400 },
      ],
    };
  }

  return null;
}

function Stepper({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border p-3">
      <span className="text-sm font-medium text-danish-navy">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="grid h-7 w-7 place-items-center rounded-full border border-border disabled:opacity-30 hover:bg-secondary"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-4 text-center text-sm font-semibold">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="grid h-7 w-7 place-items-center rounded-full border border-border hover:bg-secondary"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function BookingWizard() {
  const params = useSearchParams();
  const { currency } = useCurrency();
  const fmt = (n: number) => formatPrice(n, currency);
  const user = useCurrentUser();
  const addBooking = useBookings((s) => s.addBooking);

  const draft = React.useMemo(() => buildDraft(params), [params]);

  const [step, setStep] = React.useState(0);
  const [adults, setAdults] = React.useState(Number(params.get("adults")) || 2);
  const [children, setChildren] = React.useState(
    Number(params.get("children")) || 0
  );
  const [roomType, setRoomType] = React.useState(
    params.get("room") || draft?.roomTypes?.[0]?.name || ""
  );
  const [selectedAddons, setSelectedAddons] = React.useState<Set<string>>(
    () => new Set((params.get("addons") || "").split(",").filter(Boolean))
  );
  const [mealPref, setMealPref] = React.useState("Standard");
  const [requests, setRequests] = React.useState("");
  const [details, setDetails] = React.useState({
    fullName: user?.fullName ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    nationality: user?.nationality ?? "",
    passport: user?.passportNumber ?? "",
  });
  const [deposit, setDeposit] = React.useState(false);
  const [method, setMethod] = React.useState("Card");
  const [processing, setProcessing] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState<Booking | null>(null);
  const [emailOpen, setEmailOpen] = React.useState(false);

  // Prefill details once the user hydrates.
  React.useEffect(() => {
    if (user) {
      setDetails((d) => ({
        fullName: d.fullName || user.fullName,
        email: d.email || user.email,
        phone: d.phone || user.phone || "",
        nationality: d.nationality || user.nationality || "",
        passport: d.passport || user.passportNumber || "",
      }));
    }
  }, [user]);

  if (!draft) {
    return (
      <Container className="grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <h1 className="font-heading text-3xl font-extrabold text-danish-navy">
            Start a booking
          </h1>
          <p className="mt-2 text-muted-foreground">
            Choose a tour, hotel or flight to begin.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/tours">Browse tours</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/hotels">Browse hotels</Link>
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  const roomPrice =
    draft.roomTypes?.find((r) => r.name === roomType)?.priceDkk ??
    draft.perUnitDkk;

  const base =
    draft.type === "hotel"
      ? roomPrice * draft.nights
      : draft.perUnitDkk * adults + draft.childPriceDkk * children;

  const addonsList: BookingAddon[] = draft.availableAddons
    .filter((a) => selectedAddons.has(a.id))
    .map((a) => ({ name: a.name, priceDkk: a.priceDkk }));
  const addonsTotal = addonsList.reduce((s, a) => s + a.priceDkk, 0);
  const vat = Math.round((base + addonsTotal) * 0.25);
  const total = base + addonsTotal + vat;
  const depositDue = deposit ? Math.round(total * 0.7) : undefined;

  const toggleAddon = (id: string) =>
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const detailsValid =
    details.fullName.trim() && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(details.email);

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const finalize = (fail: boolean) => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      if (fail) {
        toast.error("Payment failed (simulated). Please try again.");
        return;
      }
      const booking = addBooking({
        type: draft.type,
        itemSlug: draft.itemSlug,
        title: draft.title,
        image: draft.image,
        startDate: draft.startDate,
        endDate: draft.endDate,
        travelers: { adults, children },
        addons: addonsList,
        basePriceDkk: base,
        addonsTotalDkk: addonsTotal,
        vatDkk: vat,
        totalDkk: total,
        deposit,
        depositDueDkk: depositDue,
        paymentMethod: method,
        specialRequests: requests || undefined,
        travelerDetails: details,
        userId: user?.id,
      });
      // Award loyalty points (1 per 100 DKK)
      if (user) useAuth.getState().addLoyalty(Math.floor(total / 100));
      setConfirmed(booking);
      setStep(5);
      toast.success("Booking confirmed!", { description: `Ref ${booking.ref}` });
    }, 1800);
  };

  return (
    <Container className="py-8">
      {/* Progress bar */}
      <div className="mx-auto mb-8 max-w-3xl">
        <div className="flex items-center">
          {STEPS.map((label, i) => (
            <React.Fragment key={label}>
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-full border-2 text-sm font-bold transition-colors",
                    i < step
                      ? "border-danish-red bg-danish-red text-white"
                      : i === step
                        ? "border-danish-red bg-white text-danish-red"
                        : "border-border bg-white text-muted-foreground"
                  )}
                >
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span
                  className={cn(
                    "mt-1.5 hidden text-xs font-medium sm:block",
                    i === step ? "text-danish-navy" : "text-muted-foreground"
                  )}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    "mx-1 h-0.5 flex-1 rounded",
                    i < step ? "bg-danish-red" : "bg-border"
                  )}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        {/* Step content */}
        <div className="min-w-0">
          {/* STEP 1 — Selection */}
          {step === 0 && (
            <StepCard title="Confirm your selection">
              <div className="flex gap-4 rounded-2xl border border-border p-4">
                {draft.image && (
                  <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={draft.image}
                      alt={draft.title}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-danish-red">
                    {draft.type}
                  </p>
                  <h3 className="font-heading text-lg font-bold text-danish-navy">
                    {draft.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {draft.subtitle}
                  </p>
                  {draft.startDate && (
                    <p className="mt-1 text-sm text-danish-navy">
                      {format(new Date(draft.startDate), "EEE, d MMM yyyy")}
                      {draft.endDate
                        ? ` – ${format(new Date(draft.endDate), "d MMM yyyy")}`
                        : ""}
                    </p>
                  )}
                </div>
              </div>

              {draft.type === "hotel" ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label className="mb-1.5 block">Room type</Label>
                    <Select value={roomType} onValueChange={setRoomType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {draft.roomTypes?.map((r) => (
                          <SelectItem key={r.name} value={r.name}>
                            {r.name} · {fmt(r.priceDkk)} · sleeps {r.capacity}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Stepper
                    label="Guests"
                    value={adults}
                    min={1}
                    onChange={setAdults}
                  />
                </div>
              ) : (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Stepper
                    label="Adults"
                    value={adults}
                    min={1}
                    onChange={setAdults}
                  />
                  <Stepper
                    label="Children"
                    value={children}
                    min={0}
                    onChange={setChildren}
                  />
                </div>
              )}
            </StepCard>
          )}

          {/* STEP 2 — Customize */}
          {step === 1 && (
            <StepCard title="Customize your trip">
              {draft.availableAddons.length > 0 && (
                <div className="space-y-2">
                  <Label>Add-ons</Label>
                  {draft.availableAddons.map((a) => {
                    const on = selectedAddons.has(a.id);
                    return (
                      <button
                        key={a.id}
                        onClick={() => toggleAddon(a.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl border p-3 text-left transition-colors",
                          on
                            ? "border-danish-red bg-danish-red-soft"
                            : "border-border hover:border-danish-sky"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "grid h-5 w-5 place-items-center rounded-md border",
                              on
                                ? "border-danish-red bg-danish-red text-white"
                                : "border-muted-foreground/40"
                            )}
                          >
                            {on && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span className="text-sm font-medium text-danish-navy">
                            {a.name}
                          </span>
                        </span>
                        <span className="text-sm font-semibold text-danish-navy">
                          +{fmt(a.priceDkk)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <Label className="mb-1.5 block">
                    {draft.type === "flight" ? "Meal" : "Meal preference"}
                  </Label>
                  <Select value={mealPref} onValueChange={setMealPref}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Standard", "Vegetarian", "Vegan", "Halal", "Gluten-free"].map(
                        (m) => (
                          <SelectItem key={m} value={m}>
                            {m}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-4">
                <Label htmlFor="requests" className="mb-1.5 block">
                  Special requests
                </Label>
                <textarea
                  id="requests"
                  value={requests}
                  onChange={(e) => setRequests(e.target.value)}
                  rows={3}
                  placeholder="Anything we should know? (optional)"
                  className="w-full rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-danish-sky"
                />
              </div>
            </StepCard>
          )}

          {/* STEP 3 — Traveler details */}
          {step === 2 && (
            <StepCard title="Traveler details">
              {!user && (
                <p className="mb-4 rounded-xl bg-secondary p-3 text-sm text-muted-foreground">
                  Checking out as a guest.{" "}
                  <Link
                    href="/login?next=/book"
                    className="font-semibold text-danish-red hover:underline"
                  >
                    Log in
                  </Link>{" "}
                  to prefill and save this booking to your account.
                </p>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full name *"
                  value={details.fullName}
                  onChange={(v) => setDetails((d) => ({ ...d, fullName: v }))}
                />
                <Field
                  label="Email *"
                  type="email"
                  value={details.email}
                  onChange={(v) => setDetails((d) => ({ ...d, email: v }))}
                />
                <Field
                  label="Phone"
                  value={details.phone}
                  onChange={(v) => setDetails((d) => ({ ...d, phone: v }))}
                />
                <Field
                  label="Nationality"
                  value={details.nationality}
                  onChange={(v) =>
                    setDetails((d) => ({ ...d, nationality: v }))
                  }
                />
                {(draft.type === "flight" || draft.type === "tour") && (
                  <Field
                    label="Passport number"
                    value={details.passport}
                    onChange={(v) => setDetails((d) => ({ ...d, passport: v }))}
                  />
                )}
              </div>
            </StepCard>
          )}

          {/* STEP 4 — Review */}
          {step === 3 && (
            <StepCard title="Review & confirm">
              <div className="space-y-3 text-sm">
                <Row label="Item" value={draft.title} />
                {draft.startDate && (
                  <Row
                    label="Dates"
                    value={
                      draft.endDate
                        ? `${format(new Date(draft.startDate), "d MMM")} – ${format(new Date(draft.endDate), "d MMM yyyy")}`
                        : format(new Date(draft.startDate), "d MMM yyyy")
                    }
                  />
                )}
                <Row
                  label="Travelers"
                  value={`${adults} adult(s)${children ? `, ${children} child(ren)` : ""}`}
                />
                <Row label="Lead traveler" value={details.fullName} />
                {addonsList.length > 0 && (
                  <Row
                    label="Add-ons"
                    value={addonsList.map((a) => a.name).join(", ")}
                  />
                )}
              </div>

              <Separator className="my-4" />
              <PriceBreakdown
                base={base}
                addons={addonsTotal}
                vat={vat}
                total={total}
                fmt={fmt}
              />

              <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3">
                <input
                  type="checkbox"
                  checked={deposit}
                  onChange={(e) => setDeposit(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-danish-red"
                />
                <span className="text-sm">
                  <span className="font-semibold text-danish-navy">
                    Pay a 30% deposit now
                  </span>
                  <span className="block text-muted-foreground">
                    Pay {fmt(Math.round(total * 0.3))} today, the rest (
                    {fmt(Math.round(total * 0.7))}) closer to departure.
                  </span>
                </span>
              </label>

              <div className="mt-4 rounded-xl bg-secondary/60 p-3 text-xs text-muted-foreground">
                <span className="font-semibold text-danish-navy">
                  Cancellation policy:
                </span>{" "}
                Free cancellation up to 14 days before. 50% refund up to 7 days
                before. Non-refundable within 7 days. (Demo policy.)
              </div>
            </StepCard>
          )}

          {/* STEP 5 — Payment */}
          {step === 4 && (
            <StepCard title="Payment">
              <p className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Mock checkout — no real card is charged.
              </p>
              <Label className="mb-2 block">Payment method</Label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PAYMENT_METHODS.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMethod(m)}
                    className={cn(
                      "rounded-xl border p-3 text-sm font-semibold transition-colors",
                      method === m
                        ? "border-danish-red bg-danish-red-soft text-danish-navy"
                        : "border-border hover:border-danish-sky"
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {method === "Card" && (
                <div className="mt-5 grid gap-4">
                  <div>
                    <Label className="mb-1.5 block">Card number</Label>
                    <Input placeholder="4242 4242 4242 4242" inputMode="numeric" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="mb-1.5 block">Expiry</Label>
                      <Input placeholder="12 / 28" />
                    </div>
                    <div>
                      <Label className="mb-1.5 block">CVC</Label>
                      <Input placeholder="123" inputMode="numeric" />
                    </div>
                  </div>
                  <div>
                    <Label className="mb-1.5 block">Name on card</Label>
                    <Input placeholder={details.fullName || "Your name"} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Any input is accepted — this is a demo.
                  </p>
                </div>
              )}

              <Separator className="my-5" />
              <Button
                size="lg"
                className="w-full"
                disabled={processing}
                onClick={() => finalize(false)}
              >
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    Pay {fmt(deposit ? Math.round(total * 0.3) : total)} with{" "}
                    {method}
                  </>
                )}
              </Button>
              <button
                onClick={() => finalize(true)}
                disabled={processing}
                className="mx-auto mt-3 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-danish-red"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Simulate a failed payment
              </button>
            </StepCard>
          )}

          {/* STEP 6 — Confirmation */}
          {step === 5 && confirmed && (
            <StepCard title="">
              <div className="text-center">
                <span className="inline-grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                  <PartyPopper className="h-8 w-8" />
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold text-danish-navy">
                  Booking confirmed!
                </h2>
                <p className="mt-1 text-muted-foreground">
                  Your reference is{" "}
                  <span className="font-bold text-danish-red">
                    {confirmed.ref}
                  </span>
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-border p-4 text-sm">
                <Row label="Item" value={confirmed.title} />
                <Row label="Total paid" value={fmt(
                  confirmed.deposit && confirmed.depositDueDkk
                    ? confirmed.totalDkk - confirmed.depositDueDkk
                    : confirmed.totalDkk
                )} />
                <Row label="Payment" value={confirmed.paymentMethod} />
                {user && (
                  <Row
                    label="Loyalty earned"
                    value={`+${Math.floor(confirmed.totalDkk / 100)} pts`}
                  />
                )}
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button onClick={() => downloadVoucher(confirmed)}>
                  <Download className="h-4 w-4" />
                  Download voucher (PDF)
                </Button>
                <Button variant="outline" onClick={() => setEmailOpen(true)}>
                  <Mail className="h-4 w-4" />
                  View confirmation email
                </Button>
                <Button asChild variant="navy">
                  <Link href="/dashboard">Go to my bookings</Link>
                </Button>
              </div>
            </StepCard>
          )}

          {/* Nav buttons */}
          {step < 4 && (
            <div className="mt-6 flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={back}
                disabled={step === 0}
                className={cn(step === 0 && "invisible")}
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={next}
                disabled={step === 2 && !detailsValid}
              >
                Continue
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
          {step === 4 && (
            <div className="mt-6">
              <Button variant="ghost" onClick={back}>
                <ChevronLeft className="h-4 w-4" />
                Back to review
              </Button>
            </div>
          )}
        </div>

        {/* Sticky summary */}
        <aside className="lg:pb-0">
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h3 className="font-heading font-bold text-danish-navy">
                Order summary
              </h3>
              <div className="mt-3 flex gap-3">
                {draft.image && (
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={draft.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-danish-navy">
                    {draft.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {draft.subtitle}
                  </p>
                </div>
              </div>
              <Separator className="my-4" />
              <PriceBreakdown
                base={base}
                addons={addonsTotal}
                vat={vat}
                total={total}
                fmt={fmt}
                compact
              />
              {deposit && depositDue && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Deposit today:{" "}
                  <span className="font-semibold text-danish-navy">
                    {fmt(total - depositDue)}
                  </span>
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Email preview modal */}
      <Dialog open={emailOpen} onOpenChange={setEmailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Confirmation email (preview)</DialogTitle>
          </DialogHeader>
          {confirmed && (
            <div className="rounded-xl border border-border">
              <div className="rounded-t-xl bg-danish-red px-5 py-3 text-white">
                <p className="font-heading font-bold">VisitDenmark Pro</p>
                <p className="text-xs text-white/80">
                  Your booking is confirmed 🎉
                </p>
              </div>
              <div className="space-y-2 p-5 text-sm">
                <p>Hi {confirmed.travelerDetails.fullName.split(" ")[0]},</p>
                <p className="text-muted-foreground">
                  Thanks for booking <strong>{confirmed.title}</strong>. Your
                  reference is <strong>{confirmed.ref}</strong>.
                </p>
                <div className="rounded-lg bg-secondary p-3">
                  <Row label="Total" value={fmt(confirmed.totalDkk)} />
                  {confirmed.startDate && (
                    <Row
                      label="Date"
                      value={format(
                        new Date(confirmed.startDate),
                        "EEE, d MMM yyyy"
                      )}
                    />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  This is a simulated email — nothing was actually sent.
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
}

function StepCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      {title && (
        <h2 className="mb-5 font-heading text-2xl font-bold text-danish-navy">
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <Label className="mb-1.5 block">{label}</Label>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-danish-navy">{value}</span>
    </div>
  );
}

function PriceBreakdown({
  base,
  addons,
  vat,
  total,
  fmt,
  compact,
}: {
  base: number;
  addons: number;
  vat: number;
  total: number;
  fmt: (n: number) => string;
  compact?: boolean;
}) {
  return (
    <div className={cn("space-y-1.5", compact ? "text-sm" : "text-sm")}>
      <Row label="Base price" value={fmt(base)} />
      {addons > 0 && <Row label="Add-ons" value={fmt(addons)} />}
      <Row label="VAT (25%)" value={fmt(vat)} />
      <div className="flex items-center justify-between border-t border-border pt-2 text-base font-bold text-danish-navy">
        <span>Total</span>
        <span>{fmt(total)}</span>
      </div>
    </div>
  );
}
