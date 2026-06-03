import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site-config";
import { SitePrefsProvider } from "@/components/providers";
import { DemoRibbon } from "@/components/layout/demo-ribbon";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { StoreBootstrap } from "@/components/store-bootstrap";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(inter.variable, jakarta.variable)}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <SitePrefsProvider>
          <StoreBootstrap />
          <DemoRibbon />
          <SiteHeader />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter />
          <CookieBanner />
          <Toaster richColors position="top-center" />
        </SitePrefsProvider>
      </body>
    </html>
  );
}
