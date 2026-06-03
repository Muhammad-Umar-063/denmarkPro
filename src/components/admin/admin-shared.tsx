"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type {
  BookingStatus,
  ContentEntity,
  ContentRecord,
  ContentStatus,
} from "@/store/types";
import {
  getBlogPosts,
  getDestinations,
  getOffers,
  getPackages,
} from "@/lib/data";

/** Treat the demo "now" as a fixed date so analytics are deterministic. */
export const DEMO_NOW = new Date("2026-06-02");

/* ------------------------------ Stat card -------------------------------- */

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  accent = "red",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  hint?: string;
  accent?: "red" | "navy" | "sky";
}) {
  const tones: Record<string, string> = {
    red: "bg-danish-red-soft text-danish-red",
    navy: "bg-danish-navy-soft text-danish-navy",
    sky: "bg-danish-sky-soft text-danish-sky",
  };
  return (
    <Card className="rounded-2xl border-border shadow-soft">
      <div className="flex items-start gap-4 p-5">
        <span
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-xl",
            tones[accent]
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          <p className="mt-1 font-heading text-2xl font-extrabold text-danish-navy">
            {value}
          </p>
          {hint && (
            <p className="mt-0.5 truncate text-xs text-muted-foreground">{hint}</p>
          )}
        </div>
      </div>
    </Card>
  );
}

/* ------------------------------ Panel ------------------------------------ */

export function Panel({
  title,
  description,
  action,
  className,
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={cn("rounded-2xl border-border shadow-soft", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border p-5">
        <div>
          <h3 className="font-heading text-lg font-bold text-danish-navy">
            {title}
          </h3>
          {description && (
            <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </Card>
  );
}

/* --------------------------- Status badges ------------------------------- */

const CONTENT_TONE: Record<ContentStatus, string> = {
  published: "border-transparent bg-emerald-100 text-emerald-700",
  draft: "border-transparent bg-amber-100 text-amber-700",
  archived: "border-transparent bg-secondary text-muted-foreground",
};

export function ContentStatusBadge({ status }: { status: ContentStatus }) {
  return (
    <Badge className={cn("capitalize", CONTENT_TONE[status])}>{status}</Badge>
  );
}

const BOOKING_TONE: Record<BookingStatus, string> = {
  confirmed: "border-transparent bg-danish-sky-soft text-danish-sky",
  completed: "border-transparent bg-emerald-100 text-emerald-700",
  cancelled: "border-transparent bg-danish-red-soft text-danish-red",
  pending: "border-transparent bg-amber-100 text-amber-700",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge className={cn("capitalize", BOOKING_TONE[status])}>{status}</Badge>
  );
}

/* ------------------------- Content merging ------------------------------- */

export const ENTITY_LABELS: Record<ContentEntity, string> = {
  packages: "Packages",
  destinations: "Destinations",
  offers: "Offers",
  blogPosts: "Blog posts",
};

export const ENTITY_SINGULAR: Record<ContentEntity, string> = {
  packages: "Package",
  destinations: "Destination",
  offers: "Offer",
  blogPosts: "Blog post",
};

/** A unified row combining a seed item with any admin override record. */
export interface ContentRow {
  id: string;
  title: string;
  summary: string;
  body: string;
  status: ContentStatus;
  seoTitle: string;
  seoDescription: string;
  isNew: boolean;
  /** True when an admin record exists (overriding/adding to the seed). */
  hasRecord: boolean;
}

interface SeedRow {
  id: string;
  title: string;
  summary: string;
  body: string;
  seoTitle: string;
  seoDescription: string;
}

function seedRows(entity: ContentEntity): SeedRow[] {
  switch (entity) {
    case "packages":
      return getPackages().map((p) => ({
        id: p.id,
        title: p.title,
        summary: p.summary,
        body: p.summary,
        seoTitle: p.title,
        seoDescription: p.summary,
      }));
    case "destinations":
      return getDestinations().map((d) => ({
        id: d.id,
        title: d.name,
        summary: d.shortDesc,
        body: d.longDesc,
        seoTitle: d.name,
        seoDescription: d.shortDesc,
      }));
    case "offers":
      return getOffers().map((o) => ({
        id: o.id,
        title: o.title,
        summary: o.description,
        body: o.description,
        seoTitle: o.title,
        seoDescription: o.description,
      }));
    case "blogPosts":
      return getBlogPosts().map((b) => ({
        id: b.id,
        title: b.title,
        summary: b.excerpt,
        body: b.body,
        seoTitle: b.title,
        seoDescription: b.excerpt,
      }));
  }
}

/**
 * Merge seed items with admin content records:
 *  - records override seed rows by id (status / SEO / body etc.)
 *  - records with isNew add brand-new rows
 * Seed items default to "published".
 */
export function mergeContent(
  entity: ContentEntity,
  records: ContentRecord[]
): ContentRow[] {
  const byId = new Map<string, ContentRecord>();
  for (const r of records) {
    if (r.entity === entity) byId.set(r.id, r);
  }

  const rows: ContentRow[] = seedRows(entity).map((seed) => {
    const rec = byId.get(seed.id);
    byId.delete(seed.id);
    return {
      id: seed.id,
      title: rec?.title || seed.title,
      summary: rec?.summary ?? seed.summary,
      body: rec?.body ?? seed.body,
      status: rec?.status ?? "published",
      seoTitle: rec?.seoTitle ?? seed.seoTitle,
      seoDescription: rec?.seoDescription ?? seed.seoDescription,
      isNew: false,
      hasRecord: Boolean(rec),
    };
  });

  // Remaining records are admin-created items not present in the seed.
  const created: ContentRow[] = [];
  for (const rec of Array.from(byId.values())) {
    created.push({
      id: rec.id,
      title: rec.title,
      summary: rec.summary ?? "",
      body: rec.body ?? "",
      status: rec.status,
      seoTitle: rec.seoTitle ?? "",
      seoDescription: rec.seoDescription ?? "",
      isNew: true,
      hasRecord: true,
    });
  }

  return [...created, ...rows];
}

/* ------------------------------ Misc ------------------------------------- */

export function truncate(text: string, max = 48): string {
  if (!text) return "—";
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

/** Deterministic colour for an initials avatar from a string. */
export function avatarTone(seed: string): string {
  const tones = [
    "bg-danish-red-soft text-danish-red",
    "bg-danish-navy-soft text-danish-navy",
    "bg-danish-sky-soft text-danish-sky",
    "bg-emerald-100 text-emerald-700",
    "bg-amber-100 text-amber-700",
  ];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return tones[h % tones.length];
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
