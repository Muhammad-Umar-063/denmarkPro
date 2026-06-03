/**
 * VisitDenmark Pro — DEMO seed data: optional paid package add-ons.
 *
 * Each of the 12 packages has 2–4 upsell options shown on the package
 * detail page's booking widget. ids follow "addon-<slug>-<n>" and every
 * packageId matches the package slug exactly.
 *
 * No backend — read through the getters in /src/lib/data.ts.
 */

import type { PackageAddon } from "@/data/types";

export const addons: PackageAddon[] = [
  /* 1. Copenhagen City Escape — copenhagen-city-escape */
  {
    id: "addon-copenhagen-city-escape-1",
    packageId: "copenhagen-city-escape",
    name: "Private airport transfer",
    priceDkk: 550,
    description:
      "Meet-and-greet chauffeur from Copenhagen Airport (CPH) straight to your hotel — skip the metro and the queues.",
  },
  {
    id: "addon-copenhagen-city-escape-2",
    packageId: "copenhagen-city-escape",
    name: "Copenhagen Card upgrade",
    priceDkk: 700,
    description:
      "72-hour city pass with free public transport and entry to 80+ museums and attractions, including Tivoli Gardens.",
  },
  {
    id: "addon-copenhagen-city-escape-3",
    packageId: "copenhagen-city-escape",
    name: "Premium harbourfront hotel upgrade",
    priceDkk: 1400,
    description:
      "Move up to a 4-star room overlooking Nyhavn or the Inner Harbour for the full two nights.",
  },
  {
    id: "addon-copenhagen-city-escape-4",
    packageId: "copenhagen-city-escape",
    name: "Add an extra day",
    priceDkk: 1200,
    description:
      "Extend your stay by one night with a free morning to explore Christiania, Torvehallerne food market, or Louisiana.",
  },

  /* 2. Fairy Tale Denmark — fairy-tale-denmark */
  {
    id: "addon-fairy-tale-denmark-1",
    packageId: "fairy-tale-denmark",
    name: "Private airport transfer",
    priceDkk: 600,
    description:
      "Private door-to-door pickup from Copenhagen Airport to your first hotel in the Odense region.",
  },
  {
    id: "addon-fairy-tale-denmark-2",
    packageId: "fairy-tale-denmark",
    name: "H.C. Andersen private storytelling guide",
    priceDkk: 1800,
    description:
      "A costumed local guide walks you through Odense's old quarter and the author's childhood home, bringing the fairy tales to life.",
  },
  {
    id: "addon-fairy-tale-denmark-3",
    packageId: "fairy-tale-denmark",
    name: "Egeskov Castle skip-the-line tickets",
    priceDkk: 450,
    description:
      "Fast-track entry to Europe's best-preserved Renaissance moat castle, its gardens, mazes and vintage car museum.",
  },
  {
    id: "addon-fairy-tale-denmark-4",
    packageId: "fairy-tale-denmark",
    name: "Premium castle-view hotel upgrade",
    priceDkk: 1600,
    description:
      "Upgrade to a superior room in a historic manor hotel with garden views for the full three nights.",
  },

  /* 3. Viking Footsteps — viking-footsteps */
  {
    id: "addon-viking-footsteps-1",
    packageId: "viking-footsteps",
    name: "Private airport transfer",
    priceDkk: 550,
    description:
      "Private transfer from Copenhagen Airport to Roskilde for a relaxed start before the Viking trail begins.",
  },
  {
    id: "addon-viking-footsteps-2",
    packageId: "viking-footsteps",
    name: "Viking ship sailing experience",
    priceDkk: 850,
    description:
      "Row and sail a reconstructed longship out of Roskilde Fjord with the crew of the Viking Ship Museum.",
  },
  {
    id: "addon-viking-footsteps-3",
    packageId: "viking-footsteps",
    name: "Private archaeology guide",
    priceDkk: 2200,
    description:
      "A specialist Viking-age historian accompanies your group across Lejre, Trelleborg and the Jelling mounds.",
  },
  {
    id: "addon-viking-footsteps-4",
    packageId: "viking-footsteps",
    name: "Add an extra day",
    priceDkk: 1500,
    description:
      "Add a fifth touring day to reach the Jelling UNESCO rune stones with an extra night's accommodation.",
  },

  /* 4. Danish Riviera & North Zealand — danish-riviera-north-zealand */
  {
    id: "addon-danish-riviera-north-zealand-1",
    packageId: "danish-riviera-north-zealand",
    name: "Private chauffeur for the day",
    priceDkk: 3200,
    description:
      "A private driver and luxury sedan at your disposal along the coastal road from Kronborg to Louisiana.",
  },
  {
    id: "addon-danish-riviera-north-zealand-2",
    packageId: "danish-riviera-north-zealand",
    name: "Premium spa hotel upgrade",
    priceDkk: 2400,
    description:
      "Upgrade to a sea-view suite with full spa and pool access at a five-star Riviera resort for both nights.",
  },
  {
    id: "addon-danish-riviera-north-zealand-3",
    packageId: "danish-riviera-north-zealand",
    name: "Hamlet evening at Kronborg Castle",
    priceDkk: 950,
    description:
      "Reserved seats for a live performance or candlelit private tour at Shakespeare's Elsinore castle.",
  },
  {
    id: "addon-danish-riviera-north-zealand-4",
    packageId: "danish-riviera-north-zealand",
    name: "Private airport transfer",
    priceDkk: 650,
    description:
      "Premium meet-and-greet transfer from Copenhagen Airport to the North Zealand coast.",
  },

  /* 5. Bornholm Island Escape — bornholm-island-escape */
  {
    id: "addon-bornholm-island-escape-1",
    packageId: "bornholm-island-escape",
    name: "Vehicle ferry & rental car upgrade",
    priceDkk: 1200,
    description:
      "Bring a compact rental car across on the fast ferry so you can explore the island's smokehouses at your own pace.",
  },
  {
    id: "addon-bornholm-island-escape-2",
    packageId: "bornholm-island-escape",
    name: "Bornholm food & craft workshop",
    priceDkk: 700,
    description:
      "Hands-on session with a local artisan — glassblowing, ceramics, or a smoked-herring tasting in Gudhjem.",
  },
  {
    id: "addon-bornholm-island-escape-3",
    packageId: "bornholm-island-escape",
    name: "Premium seaside hotel upgrade",
    priceDkk: 1500,
    description:
      "Upgrade to a coastal room with Baltic views near Svaneke for all three nights.",
  },
  {
    id: "addon-bornholm-island-escape-4",
    packageId: "bornholm-island-escape",
    name: "Add an extra day",
    priceDkk: 1600,
    description:
      "Add a fourth island day to cycle the cliffs of Hammershus or visit the round churches, plus one extra night.",
  },

  /* 6. LEGOLAND Family Adventure — legoland-family-adventure */
  {
    id: "addon-legoland-family-adventure-1",
    packageId: "legoland-family-adventure",
    name: "Extra LEGOLAND day pass",
    priceDkk: 450,
    description:
      "A second day in the park per person so the kids can ride everything twice — no rush.",
  },
  {
    id: "addon-legoland-family-adventure-2",
    packageId: "legoland-family-adventure",
    name: "LEGOLAND Hotel themed-room upgrade",
    priceDkk: 1800,
    description:
      "Stay inside the park in a Pirate, Kingdom or Ninjago themed family room with early ride access.",
  },
  {
    id: "addon-legoland-family-adventure-3",
    packageId: "legoland-family-adventure",
    name: "Private airport transfer",
    priceDkk: 500,
    description:
      "Family-sized vehicle transfer from Billund Airport to your hotel, with child seats included.",
  },
  {
    id: "addon-legoland-family-adventure-4",
    packageId: "legoland-family-adventure",
    name: "Skip-the-line ride reservation pass",
    priceDkk: 600,
    description:
      "Reserve-and-ride passes for the whole family on the most popular roller coasters and water rides.",
  },

  /* 7. New Nordic Food Tour — new-nordic-food-tour */
  {
    id: "addon-new-nordic-food-tour-1",
    packageId: "new-nordic-food-tour",
    name: "Michelin dinner experience",
    priceDkk: 1600,
    description:
      "A reserved multi-course tasting menu with wine pairing at one of Copenhagen's Michelin-starred restaurants.",
  },
  {
    id: "addon-new-nordic-food-tour-2",
    packageId: "new-nordic-food-tour",
    name: "Private chef cooking class",
    priceDkk: 1900,
    description:
      "Hands-on New Nordic cooking class with a professional chef, finishing with the meal you prepared.",
  },
  {
    id: "addon-new-nordic-food-tour-3",
    packageId: "new-nordic-food-tour",
    name: "Premium hotel upgrade",
    priceDkk: 2000,
    description:
      "Upgrade to a design hotel in the city centre, within walking distance of Torvehallerne and the harbour.",
  },
  {
    id: "addon-new-nordic-food-tour-4",
    packageId: "new-nordic-food-tour",
    name: "Private airport transfer",
    priceDkk: 600,
    description:
      "Private transfer from Copenhagen Airport so you arrive relaxed and ready for the first tasting.",
  },

  /* 8. Cycling Through Denmark — cycling-through-denmark */
  {
    id: "addon-cycling-through-denmark-1",
    packageId: "cycling-through-denmark",
    name: "E-bike upgrade",
    priceDkk: 600,
    description:
      "Swap your touring bike for a premium pedal-assist e-bike to glide over the longer daily stages with ease.",
  },
  {
    id: "addon-cycling-through-denmark-2",
    packageId: "cycling-through-denmark",
    name: "Daily luggage transfer",
    priceDkk: 900,
    description:
      "We move your bags hotel-to-hotel each day so you ride light with only a handlebar bag.",
  },
  {
    id: "addon-cycling-through-denmark-3",
    packageId: "cycling-through-denmark",
    name: "Private support guide",
    priceDkk: 4500,
    description:
      "A dedicated cycling guide rides with your group for all six days, handling navigation and roadside repairs.",
  },
  {
    id: "addon-cycling-through-denmark-4",
    packageId: "cycling-through-denmark",
    name: "Premium hotel upgrade",
    priceDkk: 1700,
    description:
      "Upgrade the overnight stops to manor and harbour hotels with secure bike storage along the Funen route.",
  },

  /* 9. Danish Christmas Markets — danish-christmas-markets */
  {
    id: "addon-danish-christmas-markets-1",
    packageId: "danish-christmas-markets",
    name: "Tivoli Christmas evening tickets",
    priceDkk: 450,
    description:
      "Entry to Tivoli Gardens after dark when the park is dressed in a million Christmas lights.",
  },
  {
    id: "addon-danish-christmas-markets-2",
    packageId: "danish-christmas-markets",
    name: "Gløgg & æbleskiver tasting tour",
    priceDkk: 500,
    description:
      "Guided crawl through the festive stalls sampling mulled wine, æbleskiver pancakes and Danish Christmas treats.",
  },
  {
    id: "addon-danish-christmas-markets-3",
    packageId: "danish-christmas-markets",
    name: "Premium hotel upgrade",
    priceDkk: 1200,
    description:
      "Upgrade to a cosy central hotel within walking distance of the Nyhavn and Højbro Plads markets.",
  },

  /* 10. Skagen & Top of Denmark — skagen-top-of-denmark */
  {
    id: "addon-skagen-top-of-denmark-1",
    packageId: "skagen-top-of-denmark",
    name: "Private airport transfer",
    priceDkk: 650,
    description:
      "Private transfer from Aalborg Airport up to Skagen at the northern tip of Jutland.",
  },
  {
    id: "addon-skagen-top-of-denmark-2",
    packageId: "skagen-top-of-denmark",
    name: "Grenen sand-worm tractor ride",
    priceDkk: 450,
    description:
      "Ride the iconic 'Sandormen' out to the very tip where the Skagerrak and Kattegat seas collide.",
  },
  {
    id: "addon-skagen-top-of-denmark-3",
    packageId: "skagen-top-of-denmark",
    name: "Skagen Painters art guide",
    priceDkk: 1800,
    description:
      "A private guide leads you through Skagens Museum and the luminous landscapes that inspired the artists' colony.",
  },
  {
    id: "addon-skagen-top-of-denmark-4",
    packageId: "skagen-top-of-denmark",
    name: "Premium beach hotel upgrade",
    priceDkk: 1500,
    description:
      "Upgrade to a classic yellow Skagen-style hotel near the dunes for all three nights.",
  },

  /* 11. Møns Klint & South Zealand — mons-klint-south-zealand */
  {
    id: "addon-mons-klint-south-zealand-1",
    packageId: "mons-klint-south-zealand",
    name: "GeoCenter Møns Klint entry",
    priceDkk: 450,
    description:
      "Tickets to the cliff-top science centre explaining the chalk, fossils and Ice Age geology of Møn.",
  },
  {
    id: "addon-mons-klint-south-zealand-2",
    packageId: "mons-klint-south-zealand",
    name: "Guided cliff & forest hike",
    priceDkk: 600,
    description:
      "A local guide leads the descent down the 497 steps to the white-chalk beach and back through the beech forest.",
  },
  {
    id: "addon-mons-klint-south-zealand-3",
    packageId: "mons-klint-south-zealand",
    name: "Dark-sky stargazing session",
    priceDkk: 500,
    description:
      "Evening stargazing in Denmark's only Dark Sky Park, with a telescope and an astronomy guide (weather permitting).",
  },

  /* 12. Complete Denmark Grand Tour — complete-denmark-grand-tour */
  {
    id: "addon-complete-denmark-grand-tour-1",
    packageId: "complete-denmark-grand-tour",
    name: "Private chauffeur & guide",
    priceDkk: 4500,
    description:
      "Your own driver-guide and premium vehicle for the full twelve-day circuit of Denmark.",
  },
  {
    id: "addon-complete-denmark-grand-tour-2",
    packageId: "complete-denmark-grand-tour",
    name: "Five-star suite upgrade",
    priceDkk: 2800,
    description:
      "Upgrade every overnight stop to five-star suites and signature design hotels across the eleven nights.",
  },
  {
    id: "addon-complete-denmark-grand-tour-3",
    packageId: "complete-denmark-grand-tour",
    name: "Michelin dinner experience",
    priceDkk: 1600,
    description:
      "A reserved tasting menu with wine pairing at a Michelin-starred restaurant during your Copenhagen leg.",
  },
  {
    id: "addon-complete-denmark-grand-tour-4",
    packageId: "complete-denmark-grand-tour",
    name: "Premium airport transfers",
    priceDkk: 700,
    description:
      "Private meet-and-greet arrival and departure transfers at Copenhagen Airport for your grand tour.",
  },
];
