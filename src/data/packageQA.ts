/**
 * VisitDenmark Pro — DEMO seed data: traveler questions & answers.
 *
 * One small Q&A thread per package (packageId === package slug), written in a
 * friendly tour-operator voice. Demo data only — no backend.
 */
import type { QA } from "@/data/types";

export const packageQA: QA[] = [
  /* ----------------------- 1. Copenhagen City Escape ----------------------- */
  {
    id: "qa-copenhagen-city-escape-1",
    packageId: "copenhagen-city-escape",
    question: "Is the Copenhagen Card included, or do we pay for attractions separately?",
    answer:
      "Your guided walking tour and the canal boat cruise are fully included. Optional museum entries such as the Rosenborg Castle crown jewels are not, but we hand you a discount voucher booklet at check-in.",
    askedBy: "Sophie L.",
    createdAt: "2026-04-18",
  },
  {
    id: "qa-copenhagen-city-escape-2",
    packageId: "copenhagen-city-escape",
    question: "How much walking should we expect each day?",
    answer:
      "Plan for around 5–7 km a day at a relaxed pace, with plenty of café stops along Nyhavn and Strøget. Copenhagen is wonderfully flat, so it never feels strenuous.",
    askedBy: "Daniel R.",
    createdAt: "2026-03-09",
  },
  {
    id: "qa-copenhagen-city-escape-3",
    packageId: "copenhagen-city-escape",
    question: "Is the hotel central enough to walk back after dinner?",
    answer:
      "Yes — you stay a short stroll from the Inner City, so most evenings you can simply wander home past the harbour. We also provide a 24-hour metro pass if you'd rather ride.",
    askedBy: "Maria K.",
    createdAt: "2026-02-21",
  },

  /* ------------------------ 2. Fairy Tale Denmark ------------------------- */
  {
    id: "qa-fairy-tale-denmark-1",
    packageId: "fairy-tale-denmark",
    question: "Do we actually visit Hans Christian Andersen's house in Odense?",
    answer:
      "Absolutely — admission to the H.C. Andersen House and a guided walk through his childhood quarter are both included on day two. It's the heart of the whole trip.",
    askedBy: "Emma T.",
    createdAt: "2026-05-12",
  },
  {
    id: "qa-fairy-tale-denmark-2",
    packageId: "fairy-tale-denmark",
    question: "Is this tour enjoyable for adults, or is it mostly aimed at kids?",
    answer:
      "It's loved by all ages. Beyond the storybook charm there are Renaissance castles, half-timbered villages and a Funen gastronomy stop, so adults travelling without children have a wonderful time.",
    askedBy: "Henrik B.",
    createdAt: "2026-04-02",
  },

  /* -------------------------- 3. Viking Footsteps ------------------------- */
  {
    id: "qa-viking-footsteps-1",
    packageId: "viking-footsteps",
    question: "Will we get to go aboard a real reconstructed Viking longship?",
    answer:
      "Yes! At the Viking Ship Museum in Roskilde you'll board a sailing reconstruction, and weather permitting we include a short hands-on rowing session out on the fjord.",
    askedBy: "Lars P.",
    createdAt: "2026-05-27",
  },
  {
    id: "qa-viking-footsteps-2",
    packageId: "viking-footsteps",
    question: "How physically demanding is the rowing and the fortress hikes?",
    answer:
      "We rate this tour Moderate. The rowing is gentle and fully optional, and the walks at Trelleborg are on even ground — a basic level of fitness is all you need.",
    askedBy: "Anders M.",
    createdAt: "2026-03-30",
  },
  {
    id: "qa-viking-footsteps-3",
    packageId: "viking-footsteps",
    question: "Are the historical talks given in English?",
    answer:
      "All guiding is in English, and several of our Viking-era guides also speak German and Danish. Just let us know your preference when you book.",
    askedBy: "Greta H.",
    createdAt: "2026-01-15",
  },

  /* ------------------ 4. Danish Riviera & North Zealand ------------------- */
  {
    id: "qa-danish-riviera-north-zealand-1",
    packageId: "danish-riviera-north-zealand",
    question: "Does the tour include entry to Kronborg, the 'Hamlet' castle?",
    answer:
      "It does — guided access to Kronborg Castle in Helsingør is part of the Luxury package, including the atmospheric casemates beneath the fortress.",
    askedBy: "Isabella F.",
    createdAt: "2026-05-08",
  },
  {
    id: "qa-danish-riviera-north-zealand-2",
    packageId: "danish-riviera-north-zealand",
    question: "Is transport private or do we travel by public train?",
    answer:
      "You travel in a private chauffeured car along the coastal road, so you can pause for photos at the beaches and Louisiana art museum whenever the view tempts you.",
    askedBy: "William G.",
    createdAt: "2026-04-22",
  },

  /* ----------------------- 5. Bornholm Island Escape ---------------------- */
  {
    id: "qa-bornholm-island-escape-1",
    packageId: "bornholm-island-escape",
    question: "How do we get to Bornholm — is the crossing included?",
    answer:
      "Yes, your return ferry from Ystad (with the connecting train from Copenhagen) is included. The fast catamaran reaches the island in about 80 minutes.",
    askedBy: "Nina S.",
    createdAt: "2026-05-19",
  },
  {
    id: "qa-bornholm-island-escape-2",
    packageId: "bornholm-island-escape",
    question: "Do we get to try the famous Bornholm smokehouses?",
    answer:
      "Of course — a tasting of traditional smoked herring at a working røgeri is built into the itinerary, alongside visits to local craft and ceramic studios.",
    askedBy: "Frederik J.",
    createdAt: "2026-03-14",
  },
  {
    id: "qa-bornholm-island-escape-3",
    packageId: "bornholm-island-escape",
    question: "Is there much free time to explore on our own?",
    answer:
      "Each afternoon has open time so you can cycle the coast, relax in Gudhjem or hike to the Hammershus ruins at your own pace. We're happy to suggest routes.",
    askedBy: "Camilla V.",
    createdAt: "2026-02-04",
  },

  /* -------------------- 6. LEGOLAND Family Adventure ---------------------- */
  {
    id: "qa-legoland-family-adventure-1",
    packageId: "legoland-family-adventure",
    question: "Are LEGOLAND park tickets included for the whole family?",
    answer:
      "Yes — a multi-day LEGOLAND Billund ticket is included for every traveller, children and adults alike, so you can return across more than one day without queuing for tickets.",
    askedBy: "Rachel D.",
    createdAt: "2026-05-25",
  },
  {
    id: "qa-legoland-family-adventure-2",
    packageId: "legoland-family-adventure",
    question: "Is this suitable for younger children, say a 3-year-old?",
    answer:
      "Definitely. LEGOLAND has a whole DUPLO zone for toddlers, our hotel rooms have family configurations, and the pace is gentle with no early starts.",
    askedBy: "Thomas W.",
    createdAt: "2026-04-30",
  },
  {
    id: "qa-legoland-family-adventure-3",
    packageId: "legoland-family-adventure",
    question: "Do you offer a discount for children on the package price?",
    answer:
      "We do — children receive a reduced rate, which you'll see itemised in the pricing breakdown when you add your travellers at booking.",
    askedBy: "Karen M.",
    createdAt: "2026-03-18",
  },

  /* ----------------------- 7. New Nordic Food Tour ------------------------ */
  {
    id: "qa-new-nordic-food-tour-1",
    packageId: "new-nordic-food-tour",
    question: "Can you cater for vegetarians and other dietary needs?",
    answer:
      "Absolutely. Our partner restaurants prepare full vegetarian, vegan and gluten-free New Nordic menus — just tell us your requirements at least a week ahead and we'll arrange everything.",
    askedBy: "Olivia C.",
    createdAt: "2026-05-21",
  },
  {
    id: "qa-new-nordic-food-tour-2",
    packageId: "new-nordic-food-tour",
    question: "Does the tour get us a table at a Michelin-starred restaurant?",
    answer:
      "Yes, one celebrated New Nordic tasting dinner is included, plus a smørrebrød lunch, a street-food market crawl and a hands-on cooking class. The fine-dining seat alone is hard to book independently.",
    askedBy: "Marcus E.",
    createdAt: "2026-04-11",
  },
  {
    id: "qa-new-nordic-food-tour-3",
    packageId: "new-nordic-food-tour",
    question: "Is alcohol and wine pairing part of the included meals?",
    answer:
      "Welcome drinks and the wine pairing at the signature dinner are included; additional drinks elsewhere are at your own cost. Non-alcoholic juice pairings are always available too.",
    askedBy: "Julia N.",
    createdAt: "2026-02-27",
  },

  /* --------------------- 8. Cycling Through Denmark ----------------------- */
  {
    id: "qa-cycling-through-denmark-1",
    packageId: "cycling-through-denmark",
    question: "How many kilometres do we cycle per day, and is it hilly?",
    answer:
      "You'll ride roughly 35–55 km a day on flat, well-marked national cycle routes across Funen. There are a few gentle rolling stretches, but nothing strenuous for a regular cyclist.",
    askedBy: "Peter A.",
    createdAt: "2026-05-16",
  },
  {
    id: "qa-cycling-through-denmark-2",
    packageId: "cycling-through-denmark",
    question: "Is luggage transported between hotels or do we carry it?",
    answer:
      "No need to carry anything beyond a day pack — your main luggage is transferred to each evening's hotel for you, so you ride light the whole way.",
    askedBy: "Lena B.",
    createdAt: "2026-04-06",
  },
  {
    id: "qa-cycling-through-denmark-3",
    packageId: "cycling-through-denmark",
    question: "Can we hire an e-bike instead of a regular bicycle?",
    answer:
      "Yes — quality hybrid bikes are included, and e-bikes are available as an add-on. We'd recommend reserving one early in summer as they're popular.",
    askedBy: "Stefan K.",
    createdAt: "2026-03-02",
  },

  /* --------------------- 9. Danish Christmas Markets ---------------------- */
  {
    id: "qa-danish-christmas-markets-1",
    packageId: "danish-christmas-markets",
    question: "Which Christmas markets are on the itinerary?",
    answer:
      "You'll visit the magical Tivoli Gardens Christmas market plus the cosy stalls at Nyhavn and Kongens Nytorv, all wrapped in lights, gløgg and æbleskiver.",
    askedBy: "Hannah O.",
    createdAt: "2026-01-22",
  },
  {
    id: "qa-danish-christmas-markets-2",
    packageId: "danish-christmas-markets",
    question: "How cold does it get, and what should we pack?",
    answer:
      "December in Copenhagen hovers around 0–4°C and can be damp, so bring a warm waterproof coat, gloves and good walking shoes. A flask of hot gløgg helps too!",
    askedBy: "Robert F.",
    createdAt: "2025-11-29",
  },

  /* --------------------- 10. Skagen & Top of Denmark ---------------------- */
  {
    id: "qa-skagen-top-of-denmark-1",
    packageId: "skagen-top-of-denmark",
    question: "Do we get to see the two seas meeting at Grenen?",
    answer:
      "Yes — a visit to the sandy tip of Grenen, where the Skagerrak and Kattegat seas collide, is a highlight of the tour, including the little 'Sandormen' tractor-bus ride out to the point.",
    askedBy: "Mette L.",
    createdAt: "2026-05-23",
  },
  {
    id: "qa-skagen-top-of-denmark-2",
    packageId: "skagen-top-of-denmark",
    question: "Is the famous Skagen artists' light worth it for photography?",
    answer:
      "It really is — the clear northern light that drew the Skagen Painters is best in the long evenings, and we time our coastal walks and the Råbjerg Mile dunes for golden hour.",
    askedBy: "Jonas V.",
    createdAt: "2026-04-09",
  },

  /* --------------------- 11. Møns Klint & South Zealand ------------------- */
  {
    id: "qa-mons-klint-south-zealand-1",
    packageId: "mons-klint-south-zealand",
    question: "Are the cliff stairs at Møns Klint difficult to manage?",
    answer:
      "The descent to the beach is around 500 steps. They're sturdy and worth it for the view, but the cliff-top trail offers spectacular scenery too if you'd rather skip the climb.",
    askedBy: "Sara D.",
    createdAt: "2026-05-04",
  },
  {
    id: "qa-mons-klint-south-zealand-2",
    packageId: "mons-klint-south-zealand",
    question: "It's a budget tour — is the overnight hotel comfortable?",
    answer:
      "Yes, we use a clean, well-rated three-star country hotel near the cliffs with breakfast included. Budget refers to great value, not basic comfort.",
    askedBy: "Niels H.",
    createdAt: "2026-03-25",
  },

  /* ------------------- 12. Complete Denmark Grand Tour -------------------- */
  {
    id: "qa-complete-denmark-grand-tour-1",
    packageId: "complete-denmark-grand-tour",
    question: "Twelve days is a lot — how much time is spent travelling versus exploring?",
    answer:
      "We pace it carefully: longer transfers are balanced with two-night stays in key cities so you actually settle in. Most days mix scenic driving with several hours of guided exploring.",
    askedBy: "Elizabeth P.",
    createdAt: "2026-05-29",
  },
  {
    id: "qa-complete-denmark-grand-tour-2",
    packageId: "complete-denmark-grand-tour",
    question: "Does the grand tour really cover Bornholm as well as the mainland?",
    answer:
      "It does — this flagship Luxury itinerary spans Copenhagen, Funen, Jutland, Skagen and a ferry crossing to Bornholm, giving you the full sweep of Denmark in one trip.",
    askedBy: "Charles B.",
    createdAt: "2026-04-15",
  },
  {
    id: "qa-complete-denmark-grand-tour-3",
    packageId: "complete-denmark-grand-tour",
    question: "What class of hotels are used over the twelve nights?",
    answer:
      "You stay in handpicked four-star and boutique hotels throughout, each chosen for its location and character, with daily breakfast and several signature dinners included.",
    askedBy: "Victoria S.",
    createdAt: "2026-02-12",
  },
];
