"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  BedDouble,
  Calendar,
  Check,
  Download,
  Heart,
  LogOut,
  MapPin,
  Pencil,
  Plane,
  Star,
  Trash2,
  Trophy,
  Users,
  Wallet,
} from "lucide-react";

import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useAuth, useCurrentUser } from "@/store/auth";
import { useBookings } from "@/store/bookings";
import { useWishlist } from "@/store/wishlist";
import { useReviews } from "@/store/reviews";
import { useHydrated } from "@/store/use-hydrated";
import type {
  Booking,
  BookingStatus,
  StoredUser,
  WishlistItem,
} from "@/store/types";

import { useCurrency } from "@/components/providers";
import { formatPrice, formatDate } from "@/lib/format";
import { downloadVoucher } from "@/lib/voucher";
import { cn } from "@/lib/utils";

/* ------------------------------- helpers ------------------------------- */

const STATUS_STYLES: Record<BookingStatus, string> = {
  confirmed: "border-transparent bg-emerald-100 text-emerald-700",
  pending: "border-transparent bg-amber-100 text-amber-700",
  completed: "border-transparent bg-danish-navy-soft text-danish-navy",
  cancelled: "border-transparent bg-rose-100 text-rose-700",
};

function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge className={cn("capitalize", STATUS_STYLES[status])}>{status}</Badge>
  );
}

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

function dateRange(b: Booking): string {
  if (!b.startDate) return "Dates to be confirmed";
  return b.endDate
    ? `${formatDate(b.startDate)} – ${formatDate(b.endDate)}`
    : formatDate(b.startDate);
}

function travelerLabel(b: Booking): string {
  const { adults, children } = b.travelers;
  const parts = [`${adults} adult${adults === 1 ? "" : "s"}`];
  if (children) parts.push(`${children} child${children === 1 ? "" : "ren"}`);
  return parts.join(", ");
}

function EmptyState({
  icon: Icon,
  title,
  description,
  cta,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  cta?: { label: string; href: string };
}) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-danish-cream/40 px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-danish-red-soft text-danish-red">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-4 font-heading text-lg font-bold text-danish-navy">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>
      {cta && (
        <Button asChild className="mt-5">
          <Link href={cta.href}>{cta.label}</Link>
        </Button>
      )}
    </div>
  );
}

/* ------------------------------- bookings ------------------------------- */

function BookingCard({ booking }: { booking: Booking }) {
  const { currency } = useCurrency();
  const cancelBooking = useBookings((s) => s.cancelBooking);

  const isUpcoming =
    booking.status === "confirmed" || booking.status === "pending";

  const typeIcon =
    booking.type === "hotel"
      ? BedDouble
      : booking.type === "flight"
        ? Plane
        : MapPin;
  const TypeIcon = typeIcon;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft sm:flex-row">
      <div className="relative aspect-[16/9] shrink-0 sm:aspect-auto sm:w-56">
        {booking.image ? (
          <Image
            src={booking.image}
            alt={booking.title}
            fill
            sizes="(max-width: 640px) 100vw, 224px"
            className="object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-danish-navy-soft text-danish-navy">
            <TypeIcon className="h-8 w-8" />
          </div>
        )}
        <div className="absolute left-3 top-3">
          <StatusBadge status={booking.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-heading text-lg font-bold leading-snug text-danish-navy">
              {booking.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">
              Ref{" "}
              <span className="font-mono text-danish-navy">{booking.ref}</span>
            </p>
          </div>
          <p className="font-heading text-lg font-bold text-danish-red">
            {formatPrice(booking.totalDkk, currency)}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-danish-red" />
            {dateRange(booking)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-danish-red" />
            {travelerLabel(booking)}
          </span>
          {booking.guide && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-danish-red" />
              {booking.guide}
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <Button
            size="sm"
            variant="outline"
            onClick={() => downloadVoucher(booking)}
          >
            <Download className="h-4 w-4" />
            Download voucher
          </Button>
          {isUpcoming && booking.status === "confirmed" && (
            <>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => toast("Modify is a demo action")}
              >
                <Pencil className="h-4 w-4" />
                Modify
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                onClick={() => {
                  cancelBooking(booking.id);
                  toast.success("Booking cancelled");
                }}
              >
                <Trash2 className="h-4 w-4" />
                Cancel
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

function BookingsTab({ user }: { user: StoredUser }) {
  const bookings = useBookings((s) => s.bookings);

  const mine = React.useMemo(
    () => bookings.filter((b) => b.userId === user.id),
    [bookings, user.id]
  );
  const upcoming = mine.filter(
    (b) => b.status === "confirmed" || b.status === "pending"
  );
  const past = mine.filter(
    (b) => b.status === "completed" || b.status === "cancelled"
  );

  if (mine.length === 0) {
    return (
      <EmptyState
        icon={Calendar}
        title="No bookings yet"
        description="When you book a tour, it will appear here with your voucher and trip details."
        cta={{ label: "Browse tours", href: "/tours" }}
      />
    );
  }

  return (
    <div className="space-y-10">
      <section>
        <h2 className="mb-4 flex items-center gap-2 font-heading text-xl font-bold text-danish-navy">
          Upcoming trips
          <Badge variant="secondary">{upcoming.length}</Badge>
        </h2>
        {upcoming.length > 0 ? (
          <div className="grid gap-4">
            {upcoming.map((b) => (
              <BookingCard key={b.id} booking={b} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No upcoming trips. Time to plan your next Danish adventure.
          </p>
        )}
      </section>

      {past.length > 0 && (
        <section>
          <h2 className="mb-4 flex items-center gap-2 font-heading text-xl font-bold text-danish-navy">
            Past &amp; cancelled
            <Badge variant="secondary">{past.length}</Badge>
          </h2>
          <div className="grid gap-4">
            {past.map((b) => (
              <BookingCard key={b.id} booking={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ------------------------------- wishlist ------------------------------- */

function wishlistHref(item: WishlistItem): string {
  const segment =
    item.kind === "tour"
      ? "tours"
      : item.kind === "hotel"
        ? "hotels"
        : "destinations";
  return `/${segment}/${item.slug}`;
}

function WishlistTab() {
  const items = useWishlist((s) => s.items);
  const remove = useWishlist((s) => s.remove);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        description="Tap the heart on any tour, hotel or destination to save it here for later."
        cta={{ label: "Discover tours", href: "/tours" }}
      />
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg"
        >
          <Link
            href={wishlistHref(item)}
            className="relative block aspect-[4/3] overflow-hidden"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, 360px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <Badge className="absolute left-3 top-3 bg-white/95 capitalize text-danish-navy hover:bg-white">
              {item.kind}
            </Badge>
          </Link>
          <div className="flex flex-1 flex-col p-4">
            <h3 className="font-heading text-base font-bold leading-snug text-danish-navy">
              <Link href={wishlistHref(item)} className="hover:text-danish-red">
                {item.title}
              </Link>
            </h3>
            {item.subtitle && (
              <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                {item.subtitle}
              </p>
            )}
            <div className="mt-auto flex items-center justify-between pt-4">
              <Button asChild size="sm" variant="outline">
                <Link href={wishlistHref(item)}>View</Link>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Remove from wishlist"
                className="h-8 w-8 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                onClick={() => {
                  remove(item.id);
                  toast("Removed from wishlist");
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* -------------------------------- reviews ------------------------------- */

function StarRating({
  value,
  onChange,
  readOnly = false,
}: {
  value: number;
  onChange?: (v: number) => void;
  readOnly?: boolean;
}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={readOnly}
          aria-label={`${n} star${n === 1 ? "" : "s"}`}
          onClick={() => onChange?.(n)}
          className={cn(
            "transition-transform",
            !readOnly && "hover:scale-110",
            readOnly && "cursor-default"
          )}
        >
          <Star
            className={cn(
              "h-5 w-5",
              n <= value
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground/40"
            )}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewsTab({ user }: { user: StoredUser }) {
  const reviews = useReviews((s) => s.reviews);
  const addReview = useReviews((s) => s.addReview);
  const removeReview = useReviews((s) => s.remove);
  const bookings = useBookings((s) => s.bookings);

  const completed = React.useMemo(
    () =>
      bookings.filter(
        (b) =>
          b.userId === user.id &&
          b.status === "completed" &&
          b.type === "tour"
      ),
    [bookings, user.id]
  );

  const [itemSlug, setItemSlug] = React.useState("");
  const [rating, setRating] = React.useState(5);
  const [title, setTitle] = React.useState("");
  const [body, setBody] = React.useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const booking = completed.find((b) => b.itemSlug === itemSlug);
    if (!booking) {
      toast.error("Please choose a tour to review");
      return;
    }
    if (!title.trim() || !body.trim()) {
      toast.error("Add a title and a few words about your trip");
      return;
    }
    addReview({
      kind: "tour",
      itemSlug: booking.itemSlug,
      itemTitle: booking.title,
      rating,
      title: title.trim(),
      body: body.trim(),
    });
    toast.success("Review submitted — pending moderation");
    setItemSlug("");
    setRating(5);
    setTitle("");
    setBody("");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <section className="order-2 lg:order-1">
        <h2 className="mb-4 font-heading text-xl font-bold text-danish-navy">
          Your reviews
        </h2>
        {reviews.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No reviews yet"
            description="Share your experience after a completed tour to help other travelers."
          />
        ) : (
          <div className="grid gap-4">
            {reviews.map((r) => (
              <Card key={r.id} className="rounded-2xl border-border shadow-soft">
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        {r.itemTitle}
                      </p>
                      <h3 className="mt-0.5 font-heading text-base font-bold text-danish-navy">
                        {r.title}
                      </h3>
                    </div>
                    <Badge
                      className={cn(
                        "capitalize",
                        r.status === "approved"
                          ? "border-transparent bg-emerald-100 text-emerald-700"
                          : "border-transparent bg-amber-100 text-amber-700"
                      )}
                    >
                      {r.status}
                    </Badge>
                  </div>
                  <div className="mt-2">
                    <StarRating value={r.rating} readOnly />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {formatDate(r.createdAt)}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                      onClick={() => {
                        removeReview(r.id);
                        toast("Review deleted");
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <aside className="order-1 lg:order-2">
        <Card className="rounded-2xl border-border shadow-soft lg:sticky lg:top-24">
          <CardHeader>
            <CardTitle className="font-heading text-lg text-danish-navy">
              Write a review
            </CardTitle>
          </CardHeader>
          <CardContent>
            {completed.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                You can review a tour once it&apos;s marked completed. Check back
                after your trip.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="review-tour">Tour</Label>
                  <Select value={itemSlug} onValueChange={setItemSlug}>
                    <SelectTrigger id="review-tour">
                      <SelectValue placeholder="Choose a completed tour" />
                    </SelectTrigger>
                    <SelectContent>
                      {completed.map((b) => (
                        <SelectItem key={b.id} value={b.itemSlug}>
                          {b.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label>Rating</Label>
                  <StarRating value={rating} onChange={setRating} />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="review-title">Title</Label>
                  <Input
                    id="review-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="A trip to remember"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="review-body">Your review</Label>
                  <textarea
                    id="review-body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    rows={4}
                    placeholder="What did you love about the experience?"
                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                </div>

                <Button type="submit" className="w-full">
                  <Check className="h-4 w-4" />
                  Submit review
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}

/* -------------------------------- profile ------------------------------- */

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div>
        <p className="text-sm font-medium text-danish-navy">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onChange}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
          checked ? "bg-danish-red" : "bg-muted"
        )}
      >
        <span
          className={cn(
            "inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-5" : "translate-x-0.5"
          )}
        />
      </button>
    </div>
  );
}

function ProfileTab({ user }: { user: StoredUser }) {
  const updateProfile = useAuth((s) => s.updateProfile);

  const [fullName, setFullName] = React.useState(user.fullName);
  const [phone, setPhone] = React.useState(user.phone ?? "");
  const [nationality, setNationality] = React.useState(user.nationality ?? "");
  const [passportNumber, setPassportNumber] = React.useState(
    user.passportNumber ?? ""
  );

  const notifications = user.notifications ?? {
    email: true,
    sms: false,
    deals: true,
  };

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim(),
      phone: phone.trim() || undefined,
      nationality: nationality.trim() || undefined,
      passportNumber: passportNumber.trim() || undefined,
    });
    toast.success("Profile updated");
  }

  function setNotification(key: keyof typeof notifications) {
    updateProfile({
      notifications: { ...notifications, [key]: !notifications[key] },
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="rounded-2xl border-border shadow-soft">
        <CardHeader>
          <CardTitle className="font-heading text-lg text-danish-navy">
            Personal details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="p-name">Full name</Label>
              <Input
                id="p-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-email">Email</Label>
              <Input id="p-email" value={user.email} disabled />
              <p className="text-xs text-muted-foreground">
                Email cannot be changed in this demo.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="p-phone">Phone</Label>
                <Input
                  id="p-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+45 …"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-nat">Nationality</Label>
                <Input
                  id="p-nat"
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  placeholder="Denmark"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-pass">Passport number</Label>
              <Input
                id="p-pass"
                value={passportNumber}
                onChange={(e) => setPassportNumber(e.target.value)}
                placeholder="For international tours"
              />
            </div>
            <Button type="submit">
              <Check className="h-4 w-4" />
              Save changes
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="rounded-2xl border-border shadow-soft">
          <CardHeader>
            <CardTitle className="font-heading text-lg text-danish-navy">
              Notification preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            <Toggle
              label="Email updates"
              description="Booking confirmations and trip reminders"
              checked={notifications.email}
              onChange={() => setNotification("email")}
            />
            <Toggle
              label="SMS alerts"
              description="Time-sensitive updates by text"
              checked={notifications.sms}
              onChange={() => setNotification("sms")}
            />
            <Toggle
              label="Deals & inspiration"
              description="Occasional offers and travel ideas"
              checked={notifications.deals}
              onChange={() => setNotification("deals")}
            />
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border shadow-soft">
          <CardHeader>
            <CardTitle className="font-heading text-lg text-danish-navy">
              Security
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Toggle
              label="Two-factor authentication"
              description="(demo — not enforced)"
              checked={Boolean(user.twoFactor)}
              onChange={() => {
                updateProfile({ twoFactor: !user.twoFactor });
                toast(
                  user.twoFactor
                    ? "Two-factor disabled"
                    : "Two-factor enabled (demo)"
                );
              }}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/* -------------------------------- loyalty ------------------------------- */

interface LoyaltyRow {
  date: string;
  label: string;
  points: number;
}

function LoyaltyTab({ user }: { user: StoredUser }) {
  const { currency } = useCurrency();
  const bookings = useBookings((s) => s.bookings);

  const rows = React.useMemo<LoyaltyRow[]>(() => {
    const earned: LoyaltyRow[] = bookings
      .filter((b) => b.userId === user.id && b.status !== "cancelled")
      .map((b) => ({
        date: b.createdAt,
        label: `Earned: ${b.title}`,
        points: Math.floor(b.totalDkk / 100),
      }))
      .filter((r) => r.points > 0);

    const redeemed: LoyaltyRow = {
      date: "2026-04-15",
      label: "Redeemed: Free airport transfer",
      points: -500,
    };

    return [...earned, redeemed].sort((a, b) =>
      a.date < b.date ? 1 : a.date > b.date ? -1 : 0
    );
  }, [bookings, user.id]);

  return (
    <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
      <Card className="overflow-hidden rounded-2xl border-transparent bg-danish-navy text-white shadow-soft">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 text-danish-sky">
            <Trophy className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Loyalty balance
            </span>
          </div>
          <p className="mt-4 font-heading text-5xl font-extrabold leading-none">
            {user.loyaltyPoints.toLocaleString("en-GB")}
          </p>
          <p className="mt-1 text-sm text-white/70">points</p>
          <Separator className="my-5 bg-white/20" />
          <p className="flex items-start gap-2 text-sm text-white/80">
            <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-danish-sky" />
            Earn 1 point per 100 DKK spent. Redeem points for upgrades, transfers
            and exclusive experiences.
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border shadow-soft">
        <CardHeader>
          <CardTitle className="font-heading text-lg text-danish-navy">
            Points history
          </CardTitle>
        </CardHeader>
        <CardContent>
          {rows.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No points activity yet. Book a tour to start earning.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="py-2.5 pr-4 font-medium">Date</th>
                    <th className="py-2.5 pr-4 font-medium">Activity</th>
                    <th className="py-2.5 text-right font-medium">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i} className="border-b border-border/60">
                      <td className="whitespace-nowrap py-3 pr-4 text-muted-foreground">
                        {formatDate(r.date)}
                      </td>
                      <td className="py-3 pr-4 text-danish-navy">{r.label}</td>
                      <td
                        className={cn(
                          "whitespace-nowrap py-3 text-right font-semibold",
                          r.points >= 0 ? "text-emerald-600" : "text-rose-600"
                        )}
                      >
                        {r.points >= 0 ? `+${r.points}` : r.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-4 text-xs text-muted-foreground">
            Rates shown for reference. Spend conversions are illustrative ·{" "}
            {formatPrice(100, currency)} ≈ 1 point.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

/* ----------------------------- dashboard shell ----------------------------- */

export function DashboardClient() {
  const hydrated = useHydrated();
  const user = useCurrentUser();
  const logout = useAuth((s) => s.logout);
  const router = useRouter();

  if (!hydrated) {
    return (
      <Container className="grid min-h-[60vh] place-items-center">
        <span className="text-muted-foreground">Loading…</span>
      </Container>
    );
  }

  if (!user) {
    return (
      <Container className="grid min-h-[60vh] place-items-center">
        <span className="text-muted-foreground">Redirecting…</span>
      </Container>
    );
  }

  const firstName = user.fullName.split(/\s+/)[0] || user.fullName;

  function handleLogout() {
    logout();
    toast("Signed out");
    router.push("/");
  }

  return (
    <Container className="py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {user.avatar ? (
            <Image
              src={user.avatar}
              alt={user.fullName}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
          ) : (
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-danish-red font-heading text-lg font-bold text-white">
              {initials(user.fullName)}
            </span>
          )}
          <div>
            <h1 className="font-heading text-2xl font-extrabold text-danish-navy sm:text-3xl">
              Welcome back, {firstName}
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage your trips, wishlist, reviews and rewards.
            </p>
          </div>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="bookings" className="mt-8">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-muted p-1">
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="loyalty">Loyalty</TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="mt-6">
          <BookingsTab user={user} />
        </TabsContent>
        <TabsContent value="wishlist" className="mt-6">
          <WishlistTab />
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          <ReviewsTab user={user} />
        </TabsContent>
        <TabsContent value="profile" className="mt-6">
          <ProfileTab user={user} />
        </TabsContent>
        <TabsContent value="loyalty" className="mt-6">
          <LoyaltyTab user={user} />
        </TabsContent>
      </Tabs>
    </Container>
  );
}
