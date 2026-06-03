"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Booking, BookingStatus } from "./types";
import { getPackages } from "@/lib/data";

function makeRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let r = "";
  for (let i = 0; i < 6; i++)
    r += chars[Math.floor(Math.random() * chars.length)];
  return `VDP-${r}`;
}
function uid(): string {
  return `bk-${Math.random().toString(36).slice(2, 9)}`;
}

const GUIDES = ["Mads Sørensen", "Ingrid Holm", "Lars Bak", "Sofie Lund"];

/** A few demo bookings so the dashboard + admin analytics aren't empty. */
function seedBookings(): Booking[] {
  const pkgs = getPackages();
  const plan: {
    i: number;
    status: BookingStatus;
    created: string;
    start: string;
    adults: number;
    children: number;
  }[] = [
    { i: 0, status: "confirmed", created: "2026-05-12", start: "2026-07-04", adults: 2, children: 0 },
    { i: 5, status: "confirmed", created: "2026-05-02", start: "2026-08-11", adults: 2, children: 2 },
    { i: 2, status: "completed", created: "2026-03-18", start: "2026-04-02", adults: 4, children: 0 },
    { i: 4, status: "completed", created: "2026-02-21", start: "2026-03-15", adults: 2, children: 0 },
    { i: 1, status: "confirmed", created: "2026-05-20", start: "2026-09-01", adults: 2, children: 1 },
    { i: 6, status: "completed", created: "2026-01-30", start: "2026-02-20", adults: 2, children: 0 },
    { i: 8, status: "cancelled", created: "2026-04-10", start: "2026-06-22", adults: 1, children: 0 },
    { i: 11, status: "confirmed", created: "2026-05-25", start: "2026-10-10", adults: 6, children: 0 },
  ];

  return plan
    .filter((p) => pkgs[p.i])
    .map((p, idx) => {
      const pkg = pkgs[p.i];
      const base = pkg.basePriceDkk * p.adults +
        Math.round(pkg.basePriceDkk * 0.75) * p.children;
      const vat = Math.round(base * 0.25);
      return {
        id: `seed-bk-${idx}`,
        ref: `VDP-DEMO${idx}${idx}`,
        type: "tour" as const,
        itemSlug: pkg.slug,
        title: pkg.title,
        image: pkg.coverImage,
        startDate: p.start,
        travelers: { adults: p.adults, children: p.children },
        addons: [],
        basePriceDkk: base,
        addonsTotalDkk: 0,
        vatDkk: vat,
        totalDkk: base + vat,
        paymentMethod: "Card",
        guide: p.status === "cancelled" ? undefined : GUIDES[idx % GUIDES.length],
        travelerDetails: {
          fullName: "Freja Jensen",
          email: "freja@example.com",
          nationality: "Denmark",
        },
        status: p.status,
        createdAt: p.created,
        userId: "user-demo",
      };
    });
}

interface NewBookingInput
  extends Omit<Booking, "id" | "ref" | "createdAt" | "status"> {
  status?: BookingStatus;
}

interface BookingsState {
  bookings: Booking[];
  seeded: boolean;
  ensureSeed: () => void;
  addBooking: (input: NewBookingInput) => Booking;
  cancelBooking: (id: string) => void;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  removeBooking: (id: string) => void;
}

export const useBookings = create<BookingsState>()(
  persist(
    (set, get) => ({
      bookings: [],
      seeded: false,
      ensureSeed: () => {
        if (get().seeded) return;
        set({ bookings: [...seedBookings(), ...get().bookings], seeded: true });
      },
      addBooking: (input) => {
        const booking: Booking = {
          ...input,
          id: uid(),
          ref: makeRef(),
          status: input.status ?? "confirmed",
          createdAt: new Date().toISOString().slice(0, 10),
        };
        set((s) => ({ bookings: [booking, ...s.bookings] }));
        return booking;
      },
      cancelBooking: (id) =>
        set((s) => ({
          bookings: s.bookings.map((b) =>
            b.id === id ? { ...b, status: "cancelled" } : b
          ),
        })),
      updateBooking: (id, patch) =>
        set((s) => ({
          bookings: s.bookings.map((b) =>
            b.id === id ? { ...b, ...patch } : b
          ),
        })),
      removeBooking: (id) =>
        set((s) => ({ bookings: s.bookings.filter((b) => b.id !== id) })),
    }),
    { name: "vdp:bookings", storage: createJSONStorage(() => localStorage) }
  )
);
