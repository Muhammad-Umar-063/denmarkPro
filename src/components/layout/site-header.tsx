"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { SearchAutocomplete } from "@/components/layout/search-autocomplete";
import {
  CurrencySwitcher,
  LanguageSwitcher,
} from "@/components/layout/prefs-switchers";
import { UserMenu } from "@/components/layout/user-menu";
import { PRIMARY_NAV } from "@/lib/site-config";
import { cn } from "@/lib/utils";

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function NavLinks({
  pathname,
  onNavigate,
  orientation = "horizontal",
}: {
  pathname: string;
  onNavigate?: () => void;
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <nav
      className={cn(
        orientation === "horizontal"
          ? "flex items-center gap-1"
          : "flex flex-col gap-1"
      )}
    >
      {PRIMARY_NAV.map((link) => {
        const active =
          link.href === "/"
            ? pathname === "/"
            : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              orientation === "vertical" && "text-base",
              active
                ? "text-danish-red"
                : "text-danish-navy hover:bg-secondary hover:text-danish-red"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useScrolled();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-md transition-shadow",
        scrolled ? "border-border shadow-soft" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 container-px">
        <Logo className="shrink-0" />

        <div className="hidden lg:block">
          <NavLinks pathname={pathname} />
        </div>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <SearchAutocomplete className="w-56 xl:w-64" />
          <LanguageSwitcher />
          <CurrencySwitcher />
          <Separator orientation="vertical" className="mx-1 h-6" />
          <UserMenu />
        </div>

        {/* Mobile */}
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto">
              <SheetHeader className="text-left">
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                <SearchAutocomplete />
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Explore
                  </p>
                  <SheetClose asChild>
                    <div>
                      <NavLinks pathname={pathname} orientation="vertical" />
                    </div>
                  </SheetClose>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <LanguageSwitcher />
                  <CurrencySwitcher />
                </div>

                <Separator />

                <UserMenu mobile />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
