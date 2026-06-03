"use client";

import * as React from "react";
import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCurrency } from "@/components/providers";
import { formatPrice } from "@/lib/format";
import { getPackages } from "@/lib/data";
import { useBookings } from "@/store/bookings";
import { BookingStatusBadge, Panel } from "./admin-shared";

const GUIDES = [
  "Mads Sørensen",
  "Ingrid Holm",
  "Lars Bak",
  "Sofie Lund",
  "Unassigned",
];

const STATUS_FILTERS: { value: string; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "pending", label: "Pending" },
];

function csvCell(value: string | number | undefined): string {
  const s = String(value ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function BookingsSection() {
  const { currency } = useCurrency();
  const bookings = useBookings((s) => s.bookings);
  const updateBooking = useBookings((s) => s.updateBooking);
  const addBooking = useBookings((s) => s.addBooking);

  const [filter, setFilter] = React.useState("all");
  const [createOpen, setCreateOpen] = React.useState(false);

  const packages = React.useMemo(() => getPackages(), []);

  // New-booking form state.
  const [form, setForm] = React.useState({
    slug: packages[0]?.slug ?? "",
    name: "",
    date: "",
    adults: "2",
  });

  const filtered = React.useMemo(
    () =>
      filter === "all"
        ? bookings
        : bookings.filter((b) => b.status === filter),
    [bookings, filter]
  );

  function createBooking() {
    const pkg = packages.find((p) => p.slug === form.slug);
    if (!pkg) return;
    const adults = Math.max(1, Number(form.adults) || 1);
    const base = pkg.basePriceDkk * adults;
    const vat = Math.round(base * 0.25);
    const name = form.name.trim() || "Guest Traveler";
    addBooking({
      type: "tour",
      itemSlug: pkg.slug,
      title: pkg.title,
      image: pkg.coverImage,
      startDate: form.date || undefined,
      travelers: { adults, children: 0 },
      addons: [],
      basePriceDkk: base,
      addonsTotalDkk: 0,
      vatDkk: vat,
      totalDkk: base + vat,
      paymentMethod: "Card",
      travelerDetails: { fullName: name, email: "" },
    });
    setForm({ slug: packages[0]?.slug ?? "", name: "", date: "", adults: "2" });
    setCreateOpen(false);
  }

  function exportCsv() {
    const headers = [
      "Ref",
      "Title",
      "Traveler",
      "Date",
      "Status",
      "Total (DKK)",
      "Guide",
    ];
    const lines = [
      headers.join(","),
      ...filtered.map((b) =>
        [
          b.ref,
          b.title,
          b.travelerDetails.fullName,
          b.startDate ?? "",
          b.status,
          b.totalDkk,
          b.guide ?? "",
        ]
          .map(csvCell)
          .join(",")
      ),
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "visitdenmarkpro-bookings.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-danish-navy">
            Bookings
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage reservations, assign guides and export records.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_FILTERS.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={exportCsv}>
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New booking
          </Button>
        </div>
      </div>

      <Panel
        title="All bookings"
        description={`${filtered.length} of ${bookings.length} shown`}
        className="overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-3 py-2.5 font-medium">Ref</th>
                <th className="px-3 py-2.5 font-medium">Tour</th>
                <th className="px-3 py-2.5 font-medium">Traveler</th>
                <th className="px-3 py-2.5 font-medium">Date</th>
                <th className="px-3 py-2.5 font-medium">Status</th>
                <th className="px-3 py-2.5 font-medium">Total</th>
                <th className="px-3 py-2.5 font-medium">Guide</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-3 py-10 text-center text-muted-foreground"
                  >
                    No bookings match this filter.
                  </td>
                </tr>
              ) : (
                filtered.map((b) => (
                  <tr
                    key={b.id}
                    className="border-b border-border/70 last:border-0"
                  >
                    <td className="px-3 py-3 font-mono text-xs font-medium text-danish-navy">
                      {b.ref}
                    </td>
                    <td className="px-3 py-3">
                      <span className="font-medium text-danish-navy">
                        {b.title}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">
                      {b.travelerDetails.fullName}
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">
                      {b.startDate ?? "—"}
                    </td>
                    <td className="px-3 py-3">
                      <BookingStatusBadge status={b.status} />
                    </td>
                    <td className="px-3 py-3 font-medium text-danish-navy">
                      {formatPrice(b.totalDkk, currency)}
                    </td>
                    <td className="px-3 py-3">
                      <Select
                        value={b.guide ?? "Unassigned"}
                        onValueChange={(v) =>
                          updateBooking(b.id, {
                            guide: v === "Unassigned" ? undefined : v,
                          })
                        }
                      >
                        <SelectTrigger className="h-8 w-[150px] text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {GUIDES.map((g) => (
                            <SelectItem key={g} value={g}>
                              {g}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New booking</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>Package</Label>
              <Select
                value={form.slug}
                onValueChange={(v) => setForm({ ...form, slug: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a tour" />
                </SelectTrigger>
                <SelectContent className="max-h-64">
                  {packages.map((p) => (
                    <SelectItem key={p.slug} value={p.slug}>
                      {p.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="b-name">Traveler name</Label>
              <Input
                id="b-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Anders Nielsen"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="b-date">Start date</Label>
                <Input
                  id="b-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="b-adults">Adults</Label>
                <Input
                  id="b-adults"
                  type="number"
                  min={1}
                  value={form.adults}
                  onChange={(e) => setForm({ ...form, adults: e.target.value })}
                />
              </div>
            </div>
            {(() => {
              const pkg = packages.find((p) => p.slug === form.slug);
              if (!pkg) return null;
              const adults = Math.max(1, Number(form.adults) || 1);
              const base = pkg.basePriceDkk * adults;
              const vat = Math.round(base * 0.25);
              return (
                <div className="rounded-xl bg-danish-cream p-4 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Base ({adults} adult{adults === 1 ? "" : "s"})</span>
                    <span>{formatPrice(base, currency)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>VAT (25%)</span>
                    <span>{formatPrice(vat, currency)}</span>
                  </div>
                  <div className="mt-1 flex justify-between border-t border-border pt-1 font-semibold text-danish-navy">
                    <span>Total</span>
                    <span>{formatPrice(base + vat, currency)}</span>
                  </div>
                </div>
              );
            })()}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button onClick={createBooking} disabled={!form.slug}>
              Create booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
