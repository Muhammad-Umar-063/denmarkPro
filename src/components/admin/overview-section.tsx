"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, Ticket, Users, Wallet } from "lucide-react";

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
import { useAuth } from "@/store/auth";
import { DEMO_NOW, Panel, StatCard } from "./admin-shared";

const RED = "#C60C30";
const NAVY = "#14213D";
const SKY = "#4DA8DA";
const PIE_COLORS = [RED, NAVY, SKY, "#A50A28", "#7CC3E8", "#1E2F54", "#d4a017"];

const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function daysAgo(n: number): Date {
  const d = new Date(DEMO_NOW);
  d.setDate(d.getDate() - n);
  return d;
}

export function OverviewSection() {
  const { currency } = useCurrency();
  const bookings = useBookings((s) => s.bookings);
  const userCount = useAuth((s) => s.users.length);
  const [period, setPeriod] = React.useState("30");

  const pkgBySlug = React.useMemo(() => {
    const map = new Map<string, ReturnType<typeof getPackages>[number]>();
    for (const p of getPackages()) map.set(p.slug, p);
    return map;
  }, []);

  const periodDays = Number(period);
  const since = React.useMemo(() => daysAgo(periodDays), [periodDays]);

  const inPeriod = React.useMemo(
    () =>
      bookings.filter((b) => {
        const created = new Date(b.createdAt);
        return !Number.isNaN(created.getTime()) && created >= since;
      }),
    [bookings, since]
  );

  const nonCancelled = React.useMemo(
    () => inPeriod.filter((b) => b.status !== "cancelled"),
    [inPeriod]
  );

  const revenue = nonCancelled.reduce((sum, b) => sum + b.totalDkk, 0);
  const avgOrder = nonCancelled.length
    ? Math.round(revenue / nonCancelled.length)
    : 0;

  /* Revenue over time (by month, all non-cancelled bookings). */
  const revenueSeries = React.useMemo(() => {
    const buckets = new Map<string, { sort: number; revenue: number }>();
    for (const b of bookings) {
      if (b.status === "cancelled") continue;
      const d = new Date(b.createdAt);
      if (Number.isNaN(d.getTime())) continue;
      const key = `${MONTH_LABELS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`;
      const sort = d.getFullYear() * 12 + d.getMonth();
      const cur = buckets.get(key) ?? { sort, revenue: 0 };
      cur.revenue += b.totalDkk;
      buckets.set(key, cur);
    }
    return Array.from(buckets.entries())
      .map(([month, v]) => ({ month, revenue: v.revenue, sort: v.sort }))
      .sort((a, b) => a.sort - b.sort);
  }, [bookings]);

  /* Bookings by package (top by count). */
  const byPackage = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of bookings) {
      if (b.status === "cancelled") continue;
      counts.set(b.title, (counts.get(b.title) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [bookings]);

  /* Top destinations (by package region). */
  const byRegion = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of bookings) {
      if (b.status === "cancelled") continue;
      const region = pkgBySlug.get(b.itemSlug)?.region ?? "Other";
      counts.set(region, (counts.get(region) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [bookings, pkgBySlug]);

  /* Conversion funnel (demo top-of-funnel + real bookings). */
  const funnel = [
    { label: "Visitors", value: 10000, tone: "bg-danish-sky" },
    { label: "Tour views", value: 3200, tone: "bg-danish-sky-light" },
    { label: "Add to cart", value: 880, tone: "bg-danish-navy" },
    { label: "Bookings", value: bookings.length, tone: "bg-danish-red" },
  ];
  const funnelMax = Math.max(...funnel.map((f) => f.value), 1);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-danish-navy">
            Performance overview
          </h2>
          <p className="text-sm text-muted-foreground">
            Metrics for bookings created in the selected window.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Period</span>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Ticket}
          label="Total bookings"
          value={String(inPeriod.length)}
          hint={`${nonCancelled.length} active`}
          accent="red"
        />
        <StatCard
          icon={Wallet}
          label="Total revenue"
          value={formatPrice(revenue, currency)}
          hint="Excludes cancelled"
          accent="navy"
        />
        <StatCard
          icon={BarChart3}
          label="Avg order value"
          value={formatPrice(avgOrder, currency)}
          hint="Per active booking"
          accent="sky"
        />
        <StatCard
          icon={Users}
          label="Active users"
          value={String(userCount)}
          hint="Registered accounts"
          accent="red"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel
          title="Revenue over time"
          description="Monthly booking revenue (all time, excluding cancellations)."
        >
          {revenueSeries.length === 0 ? (
            <EmptyChart />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart
                data={revenueSeries}
                margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={RED} stopOpacity={0.28} />
                    <stop offset="100%" stopColor={RED} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                  width={64}
                  tickFormatter={(v) => formatPrice(Number(v), currency)}
                />
                <Tooltip
                  formatter={(v) => [formatPrice(Number(v), currency), "Revenue"]}
                  contentStyle={tooltipStyle}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke={RED}
                  strokeWidth={2.5}
                  fill="url(#revFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Panel>

        <Panel
          title="Bookings by package"
          description="Most-booked tours across all time."
        >
          {byPackage.length === 0 ? (
            <EmptyChart />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={byPackage}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  tickFormatter={(v: string) =>
                    v.length > 12 ? `${v.slice(0, 11)}…` : v
                  }
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(20,33,61,0.04)" }}
                  formatter={(v) => [v, "Bookings"]}
                  contentStyle={tooltipStyle}
                />
                <Bar dataKey="count" fill={NAVY} radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Panel>

        <Panel
          title="Top destinations"
          description="Bookings grouped by tour region."
        >
          {byRegion.length === 0 ? (
            <EmptyChart />
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={byRegion}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={92}
                  paddingAngle={2}
                >
                  {byRegion.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v, n) => [v, n as string]}
                  contentStyle={tooltipStyle}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
          {byRegion.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
              {byRegion.map((r, i) => (
                <li
                  key={r.name}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  {r.name} ({r.value})
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title="Conversion funnel"
          description="From site visits to completed bookings (demo top-of-funnel)."
        >
          <div className="space-y-4 py-2">
            {funnel.map((step) => {
              const pct = Math.max((step.value / funnelMax) * 100, 6);
              const dropFromTop = ((step.value / funnel[0].value) * 100).toFixed(1);
              return (
                <div key={step.label}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium text-danish-navy">{step.label}</span>
                    <span className="text-muted-foreground">
                      {step.value.toLocaleString("en-US")} ({dropFromTop}%)
                    </span>
                  </div>
                  <div className="h-7 overflow-hidden rounded-lg bg-secondary">
                    <div
                      className={`flex h-full items-center rounded-lg ${step.tone} transition-all`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}

const tooltipStyle: React.CSSProperties = {
  borderRadius: 12,
  border: "1px solid #e7eaf1",
  boxShadow: "0 8px 30px -6px rgba(20,33,61,0.12)",
  fontSize: 13,
};

function EmptyChart() {
  return (
    <div className="grid h-[260px] place-items-center text-sm text-muted-foreground">
      No data for this period yet.
    </div>
  );
}
