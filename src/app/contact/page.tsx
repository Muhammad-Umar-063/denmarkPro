import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ChevronRight } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ContactForm } from "@/components/contact/contact-form";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with VisitDenmark Pro — send us a message or find our address, phone and email.",
};

const DETAILS = [
  {
    icon: MapPin,
    label: "Visit us",
    value: SITE.address,
  },
  {
    icon: Phone,
    label: "Call us",
    value: SITE.phone,
    href: `tel:${SITE.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email us",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: Clock,
    label: "Opening hours",
    value: "Mon–Fri, 09:00–17:00 (CET)",
  },
];

export default function ContactPage() {
  return (
    <div>
      {/* Hero band */}
      <section className="bg-danish-cream">
        <Container className="py-14 sm:py-20">
          <div className="max-w-2xl">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-danish-red">
              Contact
            </span>
            <h1 className="font-heading text-4xl font-extrabold leading-tight text-danish-navy sm:text-5xl">
              We&apos;d love to hear from you
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Questions about a tour, a booking or planning your Denmark trip?
              Send us a message and our team will get back to you. We&apos;re a
              friendly bunch.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-12">
            {/* Form */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <SectionHeading
                title="Send a message"
                description="Fill in the form below and we'll be in touch soon."
              />
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>

            {/* Details */}
            <aside className="space-y-4">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h2 className="font-heading text-lg font-bold text-danish-navy">
                  Contact details
                </h2>
                <ul className="mt-5 space-y-5">
                  {DETAILS.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className="flex items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-danish-red-soft text-danish-red">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          {label}
                        </p>
                        {href ? (
                          <a
                            href={href}
                            className="text-sm font-semibold text-danish-navy hover:text-danish-red"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold text-danish-navy">
                            {value}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-danish-navy p-6 text-white shadow-soft">
                <h3 className="font-heading text-lg font-bold">
                  Prefer the quick answers?
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Many common questions about bookings, payments and your account
                  are already answered in our FAQs.
                </p>
                <Link
                  href="/faqs"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-danish-sky hover:text-white"
                >
                  Browse FAQs
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="px-1 text-xs text-muted-foreground">
                Demo — messages are stored only in your browser and are never
                sent anywhere.
              </p>
            </aside>
          </div>
        </Container>
      </section>
    </div>
  );
}
