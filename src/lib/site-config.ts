/** Static site configuration: brand, navigation, languages. */

export const SITE = {
  name: "VisitDenmark Pro",
  tagline: "Discover Denmark, beautifully.",
  description:
    "Curated Denmark tours, hotels, and travel experiences — a demo touring platform.",
  email: "hello@visitdenmarkpro.demo",
  phone: "+45 70 20 00 00",
  address: "Rådhuspladsen 1, 1550 København, Denmark",
};

export interface NavLink {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavLink[] = [
  { label: "Tours", href: "/tours" },
  { label: "Destinations", href: "/destinations" },
  { label: "Hotels", href: "/hotels" },
  { label: "Flights", href: "/flights" },
  { label: "Map", href: "/map" },
  { label: "Packages", href: "/packages" },
  { label: "Blog", href: "/blog" },
];

export const LANGUAGES = [
  { code: "DA", label: "Dansk" },
  { code: "EN", label: "English" },
  { code: "DE", label: "Deutsch" },
  { code: "FR", label: "Français" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

export const FOOTER_LINKS = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/about#careers" },
  ],
  Explore: [
    { label: "Tours", href: "/tours" },
    { label: "Destinations", href: "/destinations" },
    { label: "Hotels", href: "/hotels" },
    { label: "Flights", href: "/flights" },
  ],
  Support: [
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
    { label: "Booking Help", href: "/faqs" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};
