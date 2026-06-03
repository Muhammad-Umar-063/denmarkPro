"use client";

import * as React from "react";
import Link from "next/link";
import { format, differenceInCalendarDays } from "date-fns";
import type { DateRange } from "react-day-picker";
import { CalendarDays, Minus, Plus } from "lucide-react";

import type { Hotel, HotelRoomType, RoomTypeName } from "@/data/types";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCurrency } from "@/components/providers";
import { formatPrice } from "@/lib/format";

export function HotelBooking({
  hotel,
  roomTypes,
}: {
  hotel: Hotel;
  roomTypes: HotelRoomType[];
}) {
  const { currency } = useCurrency();
  const [range, setRange] = React.useState<DateRange | undefined>();
  const [guests, setGuests] = React.useState(2);
  const [roomName, setRoomName] = React.useState(
    roomTypes.find((r) => r.name === "Double")?.name ?? roomTypes[0]?.name
  );

  const room = roomTypes.find((r) => r.name === roomName) ?? roomTypes[0];
  const nightly = room?.priceDkk ?? hotel.pricePerNightDkk;
  const nights =
    range?.from && range?.to
      ? Math.max(1, differenceInCalendarDays(range.to, range.from))
      : 0;
  const fmt = (n: number) => formatPrice(n, currency);
  const total = nightly * (nights || 1);

  const href = () => {
    const params = new URLSearchParams({
      hotel: hotel.slug,
      guests: String(guests),
      room: room?.name ?? "Double",
    });
    if (range?.from) params.set("from", format(range.from, "yyyy-MM-dd"));
    if (range?.to) params.set("to", format(range.to, "yyyy-MM-dd"));
    return `/book?${params.toString()}`;
  };

  const dateLabel =
    range?.from && range?.to
      ? `${format(range.from, "d MMM")} – ${format(range.to, "d MMM")}`
      : "Select dates";

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-xs text-muted-foreground">from</span>
          <p className="font-heading text-3xl font-bold text-danish-navy">
            {fmt(nightly)}
          </p>
          <span className="text-xs text-muted-foreground">per night</span>
        </div>
        <span className="rounded-lg rounded-bl-none bg-danish-navy px-2.5 py-1.5 text-sm font-bold text-white">
          {hotel.guestRating.toFixed(1)}
        </span>
      </div>

      <Separator className="my-4" />

      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Dates
      </label>
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex w-full items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-left text-sm font-medium text-danish-navy hover:border-danish-sky">
            <CalendarDays className="h-4 w-4 text-danish-red" />
            {dateLabel}
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            numberOfMonths={2}
            selected={range}
            onSelect={setRange}
            disabled={{ before: new Date() }}
          />
        </PopoverContent>
      </Popover>

      <label className="mb-1.5 mt-4 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Room type
      </label>
      <Select
        value={roomName}
        onValueChange={(v) => setRoomName(v as RoomTypeName)}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roomTypes.map((r) => (
            <SelectItem key={r.name} value={r.name}>
              {r.name} · {fmt(r.priceDkk)} · sleeps {r.capacity}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-medium text-danish-navy">Guests</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setGuests((g) => Math.max(1, g - 1))}
            disabled={guests <= 1}
            className="grid h-7 w-7 place-items-center rounded-full border border-border disabled:opacity-30 hover:bg-secondary"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-4 text-center text-sm font-semibold">{guests}</span>
          <button
            type="button"
            onClick={() => setGuests((g) => g + 1)}
            className="grid h-7 w-7 place-items-center rounded-full border border-border hover:bg-secondary"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="space-y-1.5 text-sm">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>
            {fmt(nightly)} × {nights || 1} night{(nights || 1) === 1 ? "" : "s"}
          </span>
          <span className="font-medium text-danish-navy">{fmt(total)}</span>
        </div>
        <div className="flex items-center justify-between pt-1 text-base font-bold text-danish-navy">
          <span>Total</span>
          <span>{fmt(total)}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Excludes taxes &amp; fees, shown at checkout (demo).
        </p>
      </div>

      {nights > 0 ? (
        <Button asChild size="lg" className="mt-4 w-full">
          <Link href={href()}>Reserve</Link>
        </Button>
      ) : (
        <Button size="lg" className="mt-4 w-full" disabled>
          Select dates to reserve
        </Button>
      )}
    </div>
  );
}
