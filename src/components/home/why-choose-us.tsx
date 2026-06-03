import * as React from "react";
import {
  BadgePercent,
  Headphones,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Container } from "@/components/common/container";

const TRUST = [
  {
    icon: Users,
    title: "10,000+ Happy Travelers",
    desc: "Joining tours across Denmark every year, with a 4.8★ average rating.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "Encrypted checkout with trusted methods. (Demo — payments are simulated.)",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Real people, ready to help before, during and after your trip.",
  },
  {
    icon: BadgePercent,
    title: "Best Price Guarantee",
    desc: "Find it cheaper elsewhere? We'll match the price, no quibbles.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl bg-danish-navy px-6 py-12 text-white sm:px-10 sm:py-14">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-danish-sky-light">
              Why book with us
            </span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Travel Denmark with total confidence
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition-colors hover:bg-white/10"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-danish-red/90 text-white">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
