import type { PackageInclusion } from "@/data/types";

/**
 * VisitDenmark Pro — DEMO seed data.
 *
 * What's included and excluded for each of the 12 tour packages.
 * `packageId` always equals the package slug. Ordered package-by-package,
 * with all "included" items first followed by the "excluded" items.
 */
export const inclusions: PackageInclusion[] = [
  /* ---------------------- 1. copenhagen-city-escape ---------------------- */
  { packageId: "copenhagen-city-escape", type: "included", text: "2 nights in a 4★ boutique hotel in central Copenhagen" },
  { packageId: "copenhagen-city-escape", type: "included", text: "Daily breakfast buffet at the hotel" },
  { packageId: "copenhagen-city-escape", type: "included", text: "Guided walking tour of Nyhavn, Strøget & the Royal Quarter" },
  { packageId: "copenhagen-city-escape", type: "included", text: "Canal boat cruise through the historic harbour" },
  { packageId: "copenhagen-city-escape", type: "included", text: "Entrance to Tivoli Gardens & Rosenborg Castle" },
  { packageId: "copenhagen-city-escape", type: "included", text: "Expert English-speaking local guide" },
  { packageId: "copenhagen-city-escape", type: "included", text: "48-hour Copenhagen public transport card" },
  { packageId: "copenhagen-city-escape", type: "excluded", text: "International flights to & from Copenhagen" },
  { packageId: "copenhagen-city-escape", type: "excluded", text: "Travel insurance" },
  { packageId: "copenhagen-city-escape", type: "excluded", text: "Lunches & dinners unless otherwise stated" },
  { packageId: "copenhagen-city-escape", type: "excluded", text: "Personal expenses & gratuities" },

  /* ------------------------ 2. fairy-tale-denmark ------------------------ */
  { packageId: "fairy-tale-denmark", type: "included", text: "3 nights in charming 4★ hotels in Odense & on Funen" },
  { packageId: "fairy-tale-denmark", type: "included", text: "Daily breakfast and two three-course dinners" },
  { packageId: "fairy-tale-denmark", type: "included", text: "Entrance to the Hans Christian Andersen House & museum" },
  { packageId: "fairy-tale-denmark", type: "included", text: "Guided visit to Egeskov Castle & its gardens" },
  { packageId: "fairy-tale-denmark", type: "included", text: "Air-conditioned coach transport throughout the tour" },
  { packageId: "fairy-tale-denmark", type: "included", text: "Expert English-speaking guide for all touring days" },
  { packageId: "fairy-tale-denmark", type: "included", text: "All entrance fees per the itinerary" },
  { packageId: "fairy-tale-denmark", type: "excluded", text: "International flights to & from Copenhagen" },
  { packageId: "fairy-tale-denmark", type: "excluded", text: "Travel insurance" },
  { packageId: "fairy-tale-denmark", type: "excluded", text: "Lunches & most dinners unless stated" },
  { packageId: "fairy-tale-denmark", type: "excluded", text: "Personal expenses & gratuities" },

  /* ------------------------- 3. viking-footsteps ------------------------- */
  { packageId: "viking-footsteps", type: "included", text: "4 nights in 4★ hotels across Zealand" },
  { packageId: "viking-footsteps", type: "included", text: "Daily breakfast plus a traditional Viking-style feast dinner" },
  { packageId: "viking-footsteps", type: "included", text: "Entrance to the Viking Ship Museum in Roskilde" },
  { packageId: "viking-footsteps", type: "included", text: "Guided tour of Trelleborg Viking ring fortress" },
  { packageId: "viking-footsteps", type: "included", text: "Hands-on Viking craft & axe-throwing workshop" },
  { packageId: "viking-footsteps", type: "included", text: "Expert English-speaking history guide throughout" },
  { packageId: "viking-footsteps", type: "included", text: "All ground transport in a private air-conditioned coach" },
  { packageId: "viking-footsteps", type: "included", text: "All entrance fees & activities per the itinerary" },
  { packageId: "viking-footsteps", type: "excluded", text: "International flights to & from Copenhagen" },
  { packageId: "viking-footsteps", type: "excluded", text: "Travel insurance" },
  { packageId: "viking-footsteps", type: "excluded", text: "Lunches & dinners unless otherwise stated" },
  { packageId: "viking-footsteps", type: "excluded", text: "Personal expenses & gratuities" },
  { packageId: "viking-footsteps", type: "excluded", text: "Optional evening activities" },

  /* ------------------- 4. danish-riviera-north-zealand ------------------- */
  { packageId: "danish-riviera-north-zealand", type: "included", text: "2 nights in a luxury 5★ seaside hotel on the Danish Riviera" },
  { packageId: "danish-riviera-north-zealand", type: "included", text: "Gourmet daily breakfast & one Michelin-recommended dinner" },
  { packageId: "danish-riviera-north-zealand", type: "included", text: "Private chauffeured transport throughout the tour" },
  { packageId: "danish-riviera-north-zealand", type: "included", text: "Entrance to Kronborg (Hamlet's) Castle & Frederiksborg Castle" },
  { packageId: "danish-riviera-north-zealand", type: "included", text: "Guided visit to the Louisiana Museum of Modern Art" },
  { packageId: "danish-riviera-north-zealand", type: "included", text: "Expert English-speaking private guide" },
  { packageId: "danish-riviera-north-zealand", type: "included", text: "Welcome glass of Danish sparkling wine on arrival" },
  { packageId: "danish-riviera-north-zealand", type: "excluded", text: "International flights to & from Copenhagen" },
  { packageId: "danish-riviera-north-zealand", type: "excluded", text: "Travel insurance" },
  { packageId: "danish-riviera-north-zealand", type: "excluded", text: "Lunches & dinners unless stated" },
  { packageId: "danish-riviera-north-zealand", type: "excluded", text: "Spa treatments & personal expenses" },

  /* --------------------- 5. bornholm-island-escape ----------------------- */
  { packageId: "bornholm-island-escape", type: "included", text: "3 nights in a cosy 4★ harbour hotel on Bornholm" },
  { packageId: "bornholm-island-escape", type: "included", text: "Daily breakfast featuring local Bornholm produce" },
  { packageId: "bornholm-island-escape", type: "included", text: "Return ferry & train transfers from Copenhagen via Ystad" },
  { packageId: "bornholm-island-escape", type: "included", text: "Guided tour of Hammershus, Northern Europe's largest castle ruin" },
  { packageId: "bornholm-island-escape", type: "included", text: "Smoked-herring tasting at a traditional island smokehouse" },
  { packageId: "bornholm-island-escape", type: "included", text: "Visit to a local glassblowing & ceramics workshop" },
  { packageId: "bornholm-island-escape", type: "included", text: "Expert English-speaking island guide" },
  { packageId: "bornholm-island-escape", type: "excluded", text: "International flights to & from Copenhagen" },
  { packageId: "bornholm-island-escape", type: "excluded", text: "Travel insurance" },
  { packageId: "bornholm-island-escape", type: "excluded", text: "Lunches & dinners unless otherwise stated" },
  { packageId: "bornholm-island-escape", type: "excluded", text: "Bicycle hire & personal expenses" },

  /* ------------------- 6. legoland-family-adventure ---------------------- */
  { packageId: "legoland-family-adventure", type: "included", text: "3 nights in a family room at the 4★ LEGOLAND Hotel" },
  { packageId: "legoland-family-adventure", type: "included", text: "Daily family breakfast buffet" },
  { packageId: "legoland-family-adventure", type: "included", text: "2-day LEGOLAND Billund Resort theme-park passes" },
  { packageId: "legoland-family-adventure", type: "included", text: "Entrance to LEGO House in central Billund" },
  { packageId: "legoland-family-adventure", type: "included", text: "Visit to the Givskud Zoo safari park" },
  { packageId: "legoland-family-adventure", type: "included", text: "Friendly English-speaking family host" },
  { packageId: "legoland-family-adventure", type: "included", text: "Airport meet & greet at Billund Airport" },
  { packageId: "legoland-family-adventure", type: "excluded", text: "Flights to & from Billund" },
  { packageId: "legoland-family-adventure", type: "excluded", text: "Travel insurance" },
  { packageId: "legoland-family-adventure", type: "excluded", text: "Lunches & dinners unless stated" },
  { packageId: "legoland-family-adventure", type: "excluded", text: "In-park souvenirs, snacks & personal expenses" },

  /* ---------------------- 7. new-nordic-food-tour ------------------------ */
  { packageId: "new-nordic-food-tour", type: "included", text: "4 nights in a stylish 4★ design hotel in Copenhagen" },
  { packageId: "new-nordic-food-tour", type: "included", text: "Daily breakfast plus three curated New Nordic tasting dinners" },
  { packageId: "new-nordic-food-tour", type: "included", text: "Guided street-food & gourmet market crawl at Torvehallerne" },
  { packageId: "new-nordic-food-tour", type: "included", text: "Hands-on smørrebrød (open sandwich) cooking masterclass" },
  { packageId: "new-nordic-food-tour", type: "included", text: "Craft-beer & aquavit tasting with a local sommelier" },
  { packageId: "new-nordic-food-tour", type: "included", text: "Expert English-speaking culinary guide" },
  { packageId: "new-nordic-food-tour", type: "included", text: "All food, drink & entrance fees per the itinerary" },
  { packageId: "new-nordic-food-tour", type: "excluded", text: "International flights to & from Copenhagen" },
  { packageId: "new-nordic-food-tour", type: "excluded", text: "Travel insurance" },
  { packageId: "new-nordic-food-tour", type: "excluded", text: "Meals & drinks outside the scheduled tastings" },
  { packageId: "new-nordic-food-tour", type: "excluded", text: "Personal expenses & gratuities" },

  /* --------------------- 8. cycling-through-denmark ---------------------- */
  { packageId: "cycling-through-denmark", type: "included", text: "6 nights in handpicked 3★–4★ hotels & country inns" },
  { packageId: "cycling-through-denmark", type: "included", text: "Daily breakfast and four hearty Danish dinners" },
  { packageId: "cycling-through-denmark", type: "included", text: "Quality hybrid bicycle, helmet & repair kit hire" },
  { packageId: "cycling-through-denmark", type: "included", text: "Daily luggage transfer between hotels" },
  { packageId: "cycling-through-denmark", type: "included", text: "Detailed route maps, GPS tracks & support hotline" },
  { packageId: "cycling-through-denmark", type: "included", text: "Expert English-speaking cycling guide & support van" },
  { packageId: "cycling-through-denmark", type: "included", text: "Ferry crossings between Funen's islands" },
  { packageId: "cycling-through-denmark", type: "excluded", text: "International flights to & from Denmark" },
  { packageId: "cycling-through-denmark", type: "excluded", text: "Travel insurance (including cycling cover)" },
  { packageId: "cycling-through-denmark", type: "excluded", text: "Lunches & dinners unless stated" },
  { packageId: "cycling-through-denmark", type: "excluded", text: "E-bike upgrade & personal expenses" },

  /* --------------------- 9. danish-christmas-markets --------------------- */
  { packageId: "danish-christmas-markets", type: "included", text: "2 nights in a festive 4★ hotel in central Copenhagen" },
  { packageId: "danish-christmas-markets", type: "included", text: "Daily breakfast buffet" },
  { packageId: "danish-christmas-markets", type: "included", text: "Entrance to Tivoli Gardens' Christmas market" },
  { packageId: "danish-christmas-markets", type: "included", text: "Guided evening Christmas-lights walking tour" },
  { packageId: "danish-christmas-markets", type: "included", text: "Welcome mug of gløgg (mulled wine) & æbleskiver" },
  { packageId: "danish-christmas-markets", type: "included", text: "Expert English-speaking guide" },
  { packageId: "danish-christmas-markets", type: "excluded", text: "International flights to & from Copenhagen" },
  { packageId: "danish-christmas-markets", type: "excluded", text: "Travel insurance" },
  { packageId: "danish-christmas-markets", type: "excluded", text: "Lunches & dinners unless stated" },
  { packageId: "danish-christmas-markets", type: "excluded", text: "Market purchases & personal expenses" },

  /* --------------------- 10. skagen-top-of-denmark ----------------------- */
  { packageId: "skagen-top-of-denmark", type: "included", text: "3 nights in a 4★ seaside hotel in Skagen" },
  { packageId: "skagen-top-of-denmark", type: "included", text: "Daily breakfast and one fresh-seafood dinner" },
  { packageId: "skagen-top-of-denmark", type: "included", text: "Sandormen tractor-bus ride to Grenen, where two seas meet" },
  { packageId: "skagen-top-of-denmark", type: "included", text: "Entrance to the Skagens Museum of Skagen Painters" },
  { packageId: "skagen-top-of-denmark", type: "included", text: "Guided visit to the buried Råbjerg Mile migrating dune" },
  { packageId: "skagen-top-of-denmark", type: "included", text: "Expert English-speaking nature guide" },
  { packageId: "skagen-top-of-denmark", type: "included", text: "All ground transport per the itinerary" },
  { packageId: "skagen-top-of-denmark", type: "excluded", text: "Flights to & from Aalborg" },
  { packageId: "skagen-top-of-denmark", type: "excluded", text: "Travel insurance" },
  { packageId: "skagen-top-of-denmark", type: "excluded", text: "Lunches & dinners unless otherwise stated" },
  { packageId: "skagen-top-of-denmark", type: "excluded", text: "Personal expenses & gratuities" },

  /* --------------------- 11. mons-klint-south-zealand -------------------- */
  { packageId: "mons-klint-south-zealand", type: "included", text: "1 night in a comfortable 3★ guesthouse near Møn" },
  { packageId: "mons-klint-south-zealand", type: "included", text: "Breakfast and a packed picnic lunch" },
  { packageId: "mons-klint-south-zealand", type: "included", text: "Return coach transport from Copenhagen" },
  { packageId: "mons-klint-south-zealand", type: "included", text: "Guided hike along the Møns Klint white chalk cliffs" },
  { packageId: "mons-klint-south-zealand", type: "included", text: "Entrance to the GeoCenter Møns Klint" },
  { packageId: "mons-klint-south-zealand", type: "included", text: "Friendly English-speaking guide" },
  { packageId: "mons-klint-south-zealand", type: "excluded", text: "Travel insurance" },
  { packageId: "mons-klint-south-zealand", type: "excluded", text: "Dinner & drinks" },
  { packageId: "mons-klint-south-zealand", type: "excluded", text: "Personal expenses & gratuities" },

  /* ------------------- 12. complete-denmark-grand-tour ------------------- */
  { packageId: "complete-denmark-grand-tour", type: "included", text: "11 nights in handpicked 4★ & 5★ hotels nationwide" },
  { packageId: "complete-denmark-grand-tour", type: "included", text: "Daily breakfast plus six gourmet regional dinners" },
  { packageId: "complete-denmark-grand-tour", type: "included", text: "Private air-conditioned coach with professional driver" },
  { packageId: "complete-denmark-grand-tour", type: "included", text: "Storebælt & ferry crossings including Bornholm" },
  { packageId: "complete-denmark-grand-tour", type: "included", text: "All entrance fees: castles, museums & LEGO House" },
  { packageId: "complete-denmark-grand-tour", type: "included", text: "Dedicated expert English-speaking tour director throughout" },
  { packageId: "complete-denmark-grand-tour", type: "included", text: "Airport meet & greet and all transfers" },
  { packageId: "complete-denmark-grand-tour", type: "included", text: "Welcome and farewell celebration dinners" },
  { packageId: "complete-denmark-grand-tour", type: "excluded", text: "International flights to & from Copenhagen" },
  { packageId: "complete-denmark-grand-tour", type: "excluded", text: "Comprehensive travel insurance" },
  { packageId: "complete-denmark-grand-tour", type: "excluded", text: "Lunches & dinners unless otherwise stated" },
  { packageId: "complete-denmark-grand-tour", type: "excluded", text: "Optional excursions & personal expenses" },
  { packageId: "complete-denmark-grand-tour", type: "excluded", text: "Gratuities for the guide & driver" },
];
