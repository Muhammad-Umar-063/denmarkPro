"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, TrendingUp, Compass, MapPin, BedDouble } from "lucide-react";

import {
  searchGrouped,
  TRENDING_SEARCHES,
  type SearchCategory,
} from "@/lib/search";
import { cn } from "@/lib/utils";

const CATEGORY_ICON: Record<SearchCategory, React.ComponentType<{ className?: string }>> = {
  Tour: Compass,
  Destination: MapPin,
  Hotel: BedDouble,
};

export function SearchAutocomplete({
  className,
  placeholder = "Search tours, destinations, hotels…",
}: {
  className?: string;
  placeholder?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  const groups = React.useMemo(() => searchGrouped(query, 3), [query]);

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setOpen(false);
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const hasResults = groups.length > 0;

  return (
    <div ref={ref} className={cn("relative", className)}>
      <form
        onSubmit={submit}
        role="search"
        className="flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2 transition-colors focus-within:border-danish-sky focus-within:bg-white"
      >
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          aria-label="Search"
          className="w-full bg-transparent text-sm text-danish-navy outline-none placeholder:text-muted-foreground"
        />
      </form>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-[70vh] overflow-y-auto rounded-2xl border border-border bg-white p-2 shadow-soft-lg">
          {query.trim().length < 2 ? (
            <div className="p-2">
              <p className="mb-2 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5" />
                Trending searches
              </p>
              <div className="flex flex-wrap gap-2 px-1 pb-1">
                {TRENDING_SEARCHES.map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setQuery(t);
                      setOpen(true);
                    }}
                    className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-danish-navy hover:bg-danish-navy-soft"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasResults ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              No matches for “{query}”. Try a city or tour name.
            </p>
          ) : (
            <>
              {groups.map((group) => {
                const Icon = CATEGORY_ICON[group.category];
                return (
                  <div key={group.category} className="mb-1">
                    <p className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      <Icon className="h-3.5 w-3.5" />
                      {group.category}s
                    </p>
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => go(item.href)}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-secondary"
                      >
                        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-danish-navy">
                            {item.title}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {item.subtitle}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                );
              })}
              <button
                onClick={() =>
                  go(`/search?q=${encodeURIComponent(query.trim())}`)
                }
                className="mt-1 w-full rounded-xl bg-secondary/60 px-3 py-2.5 text-center text-sm font-semibold text-danish-red hover:bg-secondary"
              >
                See all results for “{query.trim()}”
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
