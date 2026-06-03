import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, Compass, UserCog, ChevronRight } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers about bookings, payments, tours, travel in Denmark, and how this demo handles your account and data.",
};

interface QA {
  q: string;
  a: string;
}

interface FaqGroup {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  items: QA[];
}

const GROUPS: FaqGroup[] = [
  {
    id: "booking",
    icon: CreditCard,
    title: "Booking & payments",
    items: [
      {
        q: "How do I book a tour or hotel?",
        a: "Open any tour or hotel, choose your dates and travelers, add any extras, then follow the checkout steps. Your booking appears instantly in your dashboard, and you can download a PDF voucher for it.",
      },
      {
        q: "Is payment real? Will I be charged?",
        a: "No. This is a demo — all payments are simulated. No card is ever charged and no payment details leave your browser. You can enter any placeholder card details to complete a booking.",
      },
      {
        q: "Can I pay a deposit instead of the full amount?",
        a: "Yes. Where a deposit option is available at checkout you can choose to pay a smaller deposit now, with the balance shown as due later. Since payments are simulated, this is purely illustrative.",
      },
      {
        q: "How do refunds and cancellations work?",
        a: "You can cancel a booking from your dashboard at any time, which sets its status to cancelled. In this demo no money changes hands, so there is nothing to refund — but the flow mirrors a real free-cancellation policy.",
      },
      {
        q: "Which currencies are supported?",
        a: "Prices are stored in Danish kroner (DKK) and can be displayed in your chosen currency using the switcher in the header. Conversions are indicative and for display only.",
      },
    ],
  },
  {
    id: "tours",
    icon: Compass,
    title: "Tours & travel",
    items: [
      {
        q: "What's included in a tour price?",
        a: "Each tour page has a clear 'What's included' section listing exactly what is and isn't covered — typically guiding, key activities and stated meals or accommodation. Optional add-ons are shown separately at checkout.",
      },
      {
        q: "What group sizes and difficulty levels do tours have?",
        a: "Every tour lists its maximum group size, group type and a difficulty rating in the overview bar, so you can quickly judge whether it suits solo travelers, couples, families or active explorers.",
      },
      {
        q: "When is the best time to visit Denmark?",
        a: "Late spring through early autumn (May–September) brings long days, mild weather and lively harbours. Winter is quieter and atmospheric, with cosy hygge season around the holidays. Each tour notes its recommended season.",
      },
    ],
  },
  {
    id: "account",
    icon: UserCog,
    title: "Account & data",
    items: [
      {
        q: "Do I need an account to browse?",
        a: "You can explore tours, hotels and destinations freely without an account. To book, save a wishlist, leave reviews or earn loyalty points, create a free demo account — it takes a few seconds.",
      },
      {
        q: "Where is my data stored?",
        a: "Everything you create — your account, bookings, wishlist, reviews and preferences — is saved locally in your own browser using local storage. There is no server, so your data never leaves your device.",
      },
      {
        q: "How do I reset the demo data?",
        a: "Use the 'Reset demo data' control in the site (or simply clear this site's browser storage) to wipe everything and restore the original seed content, including the demo accounts. This is handy for starting fresh.",
      },
    ],
  },
];

export default function FaqsPage() {
  return (
    <div>
      {/* Hero band */}
      <section className="bg-danish-cream">
        <Container className="py-14 sm:py-20">
          <div className="max-w-2xl">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-danish-red">
              Help centre
            </span>
            <h1 className="font-heading text-4xl font-extrabold leading-tight text-danish-navy sm:text-5xl">
              Frequently asked questions
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Answers about bookings, payments, tours and how this demo handles
              your account and data. Can&apos;t find what you need? Just reach
              out.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            {GROUPS.map(({ id, icon: Icon, title, items }) => (
              <div key={id}>
                <SectionHeading title={title} className="mb-2" />
                <div className="mb-5 flex items-center gap-2 text-danish-red">
                  <Icon className="h-5 w-5" />
                  <span className="text-sm font-medium text-muted-foreground">
                    {items.length} questions
                  </span>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {items.map((item, i) => (
                    <AccordionItem key={i} value={`${id}-${i}`}>
                      <AccordionTrigger className="text-left font-semibold text-danish-navy hover:no-underline">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="leading-relaxed text-muted-foreground">
                          {item.a}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}

            {/* Still need help */}
            <div className="rounded-2xl border border-border bg-card p-7 text-center shadow-soft">
              <h2 className="font-heading text-xl font-bold text-danish-navy">
                Still have a question?
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Our team is happy to help with anything not covered here — drop
                us a message and we&apos;ll get back to you.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-danish-red hover:text-danish-red-dark"
              >
                Contact us
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
