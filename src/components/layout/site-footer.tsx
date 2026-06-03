import * as React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { ResetDemoData } from "@/components/layout/reset-demo-data";
import { SOCIAL_LINKS } from "@/components/layout/social-icons";
import { FOOTER_LINKS, SITE } from "@/lib/site-config";

const PARTNERS = [
  "VisitDenmark",
  "Wonderful Copenhagen",
  "SAS",
  "DSB Rail",
  "Color Line",
];

export function SiteFooter() {
  return (
    <footer className="bg-danish-navy text-white">
      <div className="mx-auto max-w-7xl container-px py-14">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white px-3 py-2 inline-block">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {SITE.description} Plan, compare and book curated Denmark
              experiences — all in one place.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-danish-sky-light" />
                {SITE.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-danish-sky-light" />
                {SITE.phone}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-danish-sky-light" />
                {SITE.email}
              </li>
            </ul>
            <div className="mt-5 flex gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-danish-red hover:text-white"
                >
                  <s.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                {heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Partners */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
            Our partners
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {PARTNERS.map((p) => (
              <span
                key={p}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-semibold text-white/75"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 container-px py-5 text-sm text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Demo build — not a real
            booking service.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-white">
              Cookies
            </Link>
            <ResetDemoData />
          </div>
        </div>
      </div>
    </footer>
  );
}
