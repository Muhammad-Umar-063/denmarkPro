"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogIn,
  UserPlus,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
  Ticket,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth, useCurrentUser } from "@/store/auth";
import { useHydrated } from "@/store/use-hydrated";

function initials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "U";
}

export function UserMenu({ mobile = false }: { mobile?: boolean }) {
  const hydrated = useHydrated();
  const user = useCurrentUser();
  const logout = useAuth((s) => s.logout);
  const router = useRouter();

  const signedIn = hydrated && user;

  const doLogout = () => {
    logout();
    router.push("/");
  };

  // Logged-out (also the stable SSR / pre-hydration state)
  if (!signedIn) {
    if (mobile) {
      return (
        <div className="flex flex-col gap-2">
          <Button asChild variant="outline">
            <Link href="/login">
              <LogIn className="h-4 w-4" />
              Login
            </Link>
          </Button>
          <Button asChild>
            <Link href="/signup">
              <UserPlus className="h-4 w-4" />
              Sign Up
            </Link>
          </Button>
        </div>
      );
    }
    return (
      <>
        <Button asChild variant="ghost" size="sm">
          <Link href="/login">
            <LogIn className="h-4 w-4" />
            Login
          </Link>
        </Button>
        <Button asChild size="sm">
          <Link href="/signup">
            <UserPlus className="h-4 w-4" />
            Sign Up
          </Link>
        </Button>
      </>
    );
  }

  if (mobile) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3 rounded-xl bg-secondary p-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-danish-red text-sm font-bold text-white">
            {initials(user.fullName)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-danish-navy">
              {user.fullName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user.loyaltyPoints} points
            </p>
          </div>
        </div>
        <Button asChild variant="outline">
          <Link href="/dashboard">
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
        </Button>
        {user.isAdmin && (
          <Button asChild variant="outline">
            <Link href="/admin">
              <ShieldCheck className="h-4 w-4" />
              Admin
            </Link>
          </Button>
        )}
        <Button variant="ghost" onClick={doLogout}>
          <LogOut className="h-4 w-4" />
          Log out
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-2.5 outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-danish-red text-xs font-bold text-white">
          {initials(user.fullName)}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <p className="text-sm font-semibold text-danish-navy">
            {user.fullName}
          </p>
          <p className="text-xs font-normal text-muted-foreground">
            {user.email}
          </p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/dashboard">
            <LayoutDashboard className="mr-2 h-4 w-4" />
            Dashboard
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/dashboard">
            <Ticket className="mr-2 h-4 w-4" />
            My bookings
          </Link>
        </DropdownMenuItem>
        {user.isAdmin && (
          <DropdownMenuItem asChild>
            <Link href="/admin">
              <ShieldCheck className="mr-2 h-4 w-4" />
              Admin dashboard
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={doLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
