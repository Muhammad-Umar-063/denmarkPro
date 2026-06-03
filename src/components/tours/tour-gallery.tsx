"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function TourGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const shots = images.slice(0, 5);

  const openAt = (i: number) => {
    setIndex(i);
    setOpen(true);
  };
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <>
      <div className="grid h-[22rem] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-3xl sm:h-[26rem]">
        <button
          onClick={() => openAt(0)}
          className="group relative col-span-4 row-span-2 sm:col-span-2"
        >
          <Image
            src={shots[0]}
            alt={`${title} — photo 1`}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </button>
        {shots.slice(1, 5).map((src, i) => (
          <button
            key={src + i}
            onClick={() => openAt(i + 1)}
            className="group relative hidden sm:block"
          >
            <Image
              src={src}
              alt={`${title} — photo ${i + 2}`}
              fill
              sizes="25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {i === 3 && images.length > 5 && (
              <span className="absolute inset-0 grid place-items-center bg-danish-navy/60 text-sm font-semibold text-white">
                +{images.length - 5} photos
              </span>
            )}
          </button>
        ))}
        <button
          onClick={() => openAt(0)}
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-danish-navy shadow-soft hover:bg-white"
        >
          <Expand className="h-4 w-4" />
          View all {images.length} photos
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-5xl border-0 bg-transparent p-0 shadow-none [&>button]:hidden">
          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-danish-navy">
              <Image
                src={images[index]}
                alt={`${title} — photo ${index + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute -top-3 right-0 grid h-10 w-10 place-items-center rounded-full bg-white text-danish-navy shadow-soft hover:bg-secondary sm:-right-3"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={prev}
              aria-label="Previous"
              className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-danish-navy shadow-soft hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-danish-navy shadow-soft hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-danish-navy/80 px-3 py-1 text-xs font-medium text-white">
              {index + 1} / {images.length}
            </div>
          </div>
          <div className="mt-3 flex justify-center gap-2 overflow-x-auto px-2 no-scrollbar">
            {images.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setIndex(i)}
                className={cn(
                  "relative h-14 w-20 shrink-0 overflow-hidden rounded-lg ring-2 transition",
                  i === index ? "ring-white" : "ring-transparent opacity-60"
                )}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
