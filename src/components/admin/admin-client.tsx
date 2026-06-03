"use client";

import * as React from "react";
import {
  BarChart3,
  LayoutGrid,
  Ticket,
  Users as UsersIcon,
} from "lucide-react";

import { Container } from "@/components/common/container";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/store/use-hydrated";
import { useAuth } from "@/store/auth";
import { useBookings } from "@/store/bookings";
import { OverviewSection } from "./overview-section";
import { ContentSection } from "./content-section";
import { BookingsSection } from "./bookings-section";
import { UsersSection } from "./users-section";

type TabKey = "overview" | "content" | "bookings" | "users";

const NAV: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "overview", label: "Overview", icon: BarChart3 },
  { key: "content", label: "Content", icon: LayoutGrid },
  { key: "bookings", label: "Bookings", icon: Ticket },
  { key: "users", label: "Users", icon: UsersIcon },
];

export function AdminClient() {
  const hydrated = useHydrated();
  const [tab, setTab] = React.useState<TabKey>("overview");

  // Make sure the demo seed data is present for the analytics + tables.
  const ensureUsers = useAuth((s) => s.ensureSeed);
  const ensureBookings = useBookings((s) => s.ensureSeed);
  React.useEffect(() => {
    if (!hydrated) return;
    ensureUsers();
    ensureBookings();
  }, [hydrated, ensureUsers, ensureBookings]);

  if (!hydrated) {
    return (
      <Container className="grid min-h-[60vh] place-items-center">
        <span className="text-muted-foreground">Loading…</span>
      </Container>
    );
  }

  return (
    <Container className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="mb-1 inline-block text-sm font-semibold uppercase tracking-wider text-danish-red">
            Admin
          </span>
          <h1 className="font-heading text-3xl font-extrabold text-danish-navy sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Analytics, content, bookings and users for VisitDenmark Pro.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[14rem_1fr]">
        {/* Left vertical nav */}
        <aside>
          <nav className="lg:sticky lg:top-24">
            <ul className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
              {NAV.map((item) => {
                const active = tab === item.key;
                const Icon = item.icon;
                return (
                  <li key={item.key} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setTab(item.key)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex w-full items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-danish-red text-white shadow-soft"
                          : "text-muted-foreground hover:bg-danish-red-soft hover:text-danish-red"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Active section */}
        <div className="min-w-0">
          {tab === "overview" && <OverviewSection />}
          {tab === "content" && <ContentSection />}
          {tab === "bookings" && <BookingsSection />}
          {tab === "users" && <UsersSection />}
        </div>
      </div>
    </Container>
  );
}
