"use client";

import * as React from "react";
import { Mail, Send } from "lucide-react";
import { toast } from "sonner";

import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

const KEY = "vdp:newsletter";

export function Newsletter() {
  const [email, setEmail] = React.useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    try {
      const existing = JSON.parse(localStorage.getItem(KEY) || "[]");
      const list = Array.isArray(existing) ? existing : [];
      if (!list.includes(value)) list.push(value);
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
    toast.success("You're on the list! 🇩🇰", {
      description: "Thanks for subscribing — watch your inbox for Denmark deals.",
    });
    setEmail("");
  };

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-danish-red to-danish-red-dark px-6 py-12 text-white shadow-brand sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 -left-8 h-56 w-56 rounded-full bg-white/5" />
          <div className="relative mx-auto max-w-2xl text-center">
            <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
              <Mail className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Get Denmark travel deals in your inbox
            </h2>
            <p className="mt-3 text-white/85">
              Subscribe for seasonal offers, new tours and insider tips. No
              spam — unsubscribe anytime.
            </p>
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address"
                className="h-12 w-full rounded-xl border border-white/30 bg-white/10 px-4 text-white placeholder:text-white/60 outline-none focus:border-white focus:bg-white/20"
              />
              <Button
                type="submit"
                size="lg"
                variant="secondary"
                className="h-12 shrink-0 bg-white text-danish-red hover:bg-white/90"
              >
                Subscribe
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-3 text-xs text-white/60">
              Demo — your email is stored only in this browser.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
