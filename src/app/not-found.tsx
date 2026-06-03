import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center py-20">
      <Container className="max-w-xl text-center">
        <span className="inline-grid h-16 w-16 place-items-center rounded-2xl bg-danish-navy-soft text-danish-navy">
          <Compass className="h-8 w-8" />
        </span>
        <p className="mt-6 font-heading text-6xl font-extrabold text-danish-red">
          404
        </p>
        <h1 className="mt-2 font-heading text-2xl font-bold text-danish-navy">
          This page wandered off the map
        </h1>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          We couldn&apos;t find what you were looking for. Let&apos;s get you
          back on the trail.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back to homepage
          </Link>
        </Button>
      </Container>
    </section>
  );
}
