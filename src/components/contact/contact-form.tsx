"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const KEY = "vdp:messages";

interface StoredMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const empty = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [form, setForm] = React.useState(empty);
  const [submitting, setSubmitting] = React.useState(false);

  const update =
    (field: keyof typeof empty) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      toast.error("Please fill in every field.");
      return;
    }
    if (!EMAIL_RE.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const existing = JSON.parse(localStorage.getItem(KEY) || "[]");
      const list: StoredMessage[] = Array.isArray(existing) ? existing : [];
      list.push({
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        email,
        subject,
        message,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(KEY, JSON.stringify(list));
      toast.success("Message sent! 🇩🇰", {
        description: "Thanks for reaching out — we'll get back to you soon.",
      });
      setForm(empty);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cf-name">Name</Label>
          <Input
            id="cf-name"
            value={form.name}
            onChange={update("name")}
            placeholder="Freja Jensen"
            autoComplete="name"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cf-email">Email</Label>
          <Input
            id="cf-email"
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cf-subject">Subject</Label>
        <Input
          id="cf-subject"
          value={form.subject}
          onChange={update("subject")}
          placeholder="How can we help?"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cf-message">Message</Label>
        <textarea
          id="cf-message"
          value={form.message}
          onChange={update("message")}
          rows={6}
          placeholder="Tell us a little about your trip or question…"
          className={cn(
            "flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm transition-colors",
            "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
            "disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
          )}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-muted-foreground">
          Demo — messages are stored only in your browser.
        </p>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Send message"}
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
