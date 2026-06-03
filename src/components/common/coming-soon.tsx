import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Hammer } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

interface ComingSoonProps {
  title: string;
  description: string;
  /** e.g. "Phase 2" — which build stage delivers this. */
  phase?: string;
}

/**
 * Friendly placeholder for routes that are linked in the UI but built in a
 * later phase of this demo. Keeps the walkthrough click-able without 404s.
 */
export function ComingSoon({ title, description, phase }: ComingSoonProps) {
  return (
    <section className="grid min-h-[60vh] place-items-center py-20">
      <Container className="max-w-2xl text-center">
        <span className="inline-grid h-16 w-16 place-items-center rounded-2xl bg-danish-red-soft text-danish-red">
          <Compass className="h-8 w-8" />
        </span>
        <h1 className="mt-6 font-heading text-4xl font-extrabold text-danish-navy">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          {description}
        </p>
        {phase && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-danish-navy">
            <Hammer className="h-4 w-4 text-danish-sky" />
            Built in {phase} of this demo
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to homepage
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
