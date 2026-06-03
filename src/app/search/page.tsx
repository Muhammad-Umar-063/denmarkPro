import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";

import { Container } from "@/components/common/container";
import { SearchAutocomplete } from "@/components/layout/search-autocomplete";
import { searchGrouped, searchAll } from "@/lib/search";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q ?? "").trim();
  const groups = q ? searchGrouped(q, 12) : [];
  const total = q ? searchAll(q, 100).length : 0;

  return (
    <>
      <div className="border-b border-border bg-danish-cream">
        <Container className="py-10">
          <h1 className="font-heading text-3xl font-extrabold text-danish-navy sm:text-4xl">
            {q ? (
              <>
                Results for <span className="text-danish-red">“{q}”</span>
              </>
            ) : (
              "Search"
            )}
          </h1>
          {q && (
            <p className="mt-1 text-muted-foreground">
              {total} {total === 1 ? "result" : "results"} across tours,
              destinations and hotels.
            </p>
          )}
          <div className="mt-5 max-w-xl">
            <SearchAutocomplete />
          </div>
        </Container>
      </div>

      <Container className="py-10">
        {!q ? (
          <p className="py-16 text-center text-muted-foreground">
            Start typing above to search tours, destinations and hotels.
          </p>
        ) : groups.length === 0 ? (
          <div className="grid place-items-center py-20 text-center">
            <SearchIcon className="h-10 w-10 text-muted-foreground/40" />
            <p className="mt-3 font-heading text-lg font-bold text-danish-navy">
              No results for “{q}”
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a city (Copenhagen), a tour theme (food, viking) or a hotel
              type.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {groups.map((group) => (
              <section key={group.category}>
                <h2 className="mb-5 font-heading text-2xl font-bold text-danish-navy">
                  {group.category}s
                </h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="group flex gap-4 overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-soft-lg"
                    >
                      <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="flex min-w-0 flex-col justify-center">
                        <span className="truncate font-heading font-bold text-danish-navy group-hover:text-danish-red">
                          {item.title}
                        </span>
                        <span className="truncate text-sm text-muted-foreground">
                          {item.subtitle}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
