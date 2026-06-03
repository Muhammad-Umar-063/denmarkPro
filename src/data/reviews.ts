/**
 * VisitDenmark Pro — DEMO seed data: traveler reviews.
 *
 * Read through the getters in /src/lib/data.ts. Some reviews are attached to a
 * package via `packageId` (matching a Package slug); others are general.
 */

import type { Review } from "@/data/types";
import { avatar } from "@/lib/images";

export const reviews: Review[] = [
  /* ----------------------- copenhagen-city-escape ----------------------- */
  {
    id: "review-1",
    packageId: "copenhagen-city-escape",
    authorName: "Sophie Lindqvist",
    authorAvatar: avatar(12),
    rating: 5,
    title: "Copenhagen done right",
    body:
      "Three effortless days from Nyhavn to Tivoli, all perfectly paced. Our guide knew exactly which cafés to skip the queues at and got us into Christiansborg without the fuss. The harbour bath swim before breakfast was the highlight I never knew I needed.",
    createdAt: "2026-04-18",
    verified: true,
    authorCountry: "Sweden",
  },
  {
    id: "review-2",
    packageId: "copenhagen-city-escape",
    authorName: "Thomas Müller",
    authorAvatar: avatar(3),
    rating: 5,
    title: "A perfect long weekend",
    body:
      "We packed Rosenborg Castle, the canal tour and an evening at Tivoli into a weekend without ever feeling rushed. The walking distances were sensible and the hotel right by Strøget meant we could pop back any time. Ideal first taste of the city.",
    createdAt: "2025-10-12",
    verified: true,
    authorCountry: "Germany",
  },
  {
    id: "review-3",
    packageId: "copenhagen-city-escape",
    authorName: "Rachel Pearson",
    authorAvatar: avatar(19),
    rating: 4,
    title: "Charming and well organised",
    body:
      "Loved cycling along the harbour and the smørrebrød lunch was a real highlight. The Tivoli evening ran a little late for us, but everything else was spot on. Great value for a city this beautiful.",
    createdAt: "2025-07-29",
    verified: true,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-4",
    packageId: "copenhagen-city-escape",
    authorName: "Olivia Chen",
    authorAvatar: avatar(41),
    rating: 5,
    title: "Hygge in the heart of the city",
    body:
      "From the colourful Nyhavn houses to a candlelit dinner in the Latin Quarter, the whole trip oozed that famous Danish cosiness. Our guide's local restaurant tips were worth the price alone. Could not have asked for a smoother three days.",
    createdAt: "2026-02-03",
    verified: false,
    authorCountry: "Canada",
  },

  /* ------------------------- fairy-tale-denmark ------------------------- */
  {
    id: "review-5",
    packageId: "fairy-tale-denmark",
    authorName: "James Holloway",
    authorAvatar: avatar(34),
    rating: 5,
    title: "Straight out of a storybook",
    body:
      "Odense and the Hans Christian Andersen trail completely charmed my partner and me. Wandering the cobbled lanes at golden hour, then a castle dinner the same evening — it genuinely felt like stepping into one of the tales. Beautifully organised from start to finish.",
    createdAt: "2026-03-09",
    verified: true,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-6",
    packageId: "fairy-tale-denmark",
    authorName: "Isabella Romano",
    authorAvatar: avatar(22),
    rating: 5,
    title: "Funen is pure enchantment",
    body:
      "Egeskov Castle with its moat and gardens was the dream, and the H.C. Andersen House museum was far more moving than I expected. Every stop on Funen felt like a postcard. The four days flew by far too quickly.",
    createdAt: "2025-08-26",
    verified: true,
    authorCountry: "Italy",
  },
  {
    id: "review-7",
    packageId: "fairy-tale-denmark",
    authorName: "Lars Pedersen",
    authorAvatar: avatar(8),
    rating: 4,
    title: "Lovely, gentle pace",
    body:
      "A relaxed itinerary that suited my parents perfectly. The half-timbered houses of Odense and the storyteller walking tour were the standouts. Wish we'd had an extra hour at Egeskov, but a wonderful trip overall.",
    createdAt: "2025-11-18",
    verified: true,
    authorCountry: "Norway",
  },
  {
    id: "review-8",
    packageId: "fairy-tale-denmark",
    authorName: "Charlotte Dupont",
    authorAvatar: avatar(50),
    rating: 5,
    title: "Magical for the whole family",
    body:
      "Our daughter is obsessed with The Little Mermaid, so this was the trip of her dreams. The guides wove the fairy tales into every stop and even the kids stayed captivated. Odense at dusk is something we will never forget.",
    createdAt: "2026-01-22",
    verified: true,
    authorCountry: "France",
  },

  /* -------------------------- viking-footsteps -------------------------- */
  {
    id: "review-9",
    packageId: "viking-footsteps",
    authorName: "Erik Johansson",
    authorAvatar: avatar(15),
    rating: 5,
    title: "History brought to life",
    body:
      "Standing inside the reconstructed longhouses at the Roskilde Viking Ship Museum gave me goosebumps. Climbing aboard the restored vessels and learning to read the runestones at Jelling made the whole saga feel real. An adventure with genuine depth.",
    createdAt: "2025-09-14",
    verified: true,
    authorCountry: "Sweden",
  },
  {
    id: "review-10",
    packageId: "viking-footsteps",
    authorName: "Michael O'Brien",
    authorAvatar: avatar(27),
    rating: 5,
    title: "Five days I'd do again tomorrow",
    body:
      "From the Trelleborg ring fortress to a hands-on axe-throwing session, this tour balanced learning and fun perfectly. The guide was a walking encyclopaedia of Norse history. Roskilde Cathedral at the end was a stunning bonus.",
    createdAt: "2026-04-02",
    verified: true,
    authorCountry: "United States",
  },
  {
    id: "review-11",
    packageId: "viking-footsteps",
    authorName: "Hannah Vogel",
    authorAvatar: avatar(38),
    rating: 4,
    title: "Brilliant for history buffs",
    body:
      "The reconstructed Viking village and the ship-sailing demonstration were unforgettable. A couple of the transfers between Zealand sites were long, but the storytelling along the way kept us hooked. Worth every minute.",
    createdAt: "2025-07-19",
    verified: false,
    authorCountry: "Germany",
  },
  {
    id: "review-12",
    packageId: "viking-footsteps",
    authorName: "Sven Eriksen",
    authorAvatar: avatar(46),
    rating: 5,
    title: "Roskilde was the highlight",
    body:
      "I came for the longships and stayed enthralled by everything else. Rowing one of the museum boats out onto the fjord with the team is something every visitor should try. Deeply immersive and superbly guided.",
    createdAt: "2026-05-06",
    verified: true,
    authorCountry: "Norway",
  },

  /* ------------------- danish-riviera-north-zealand -------------------- */
  {
    id: "review-13",
    packageId: "danish-riviera-north-zealand",
    authorName: "Elena Castillo",
    authorAvatar: avatar(28),
    rating: 4,
    title: "Castles, coast and calm",
    body:
      "Kronborg at Helsingør was breathtaking, and the Louisiana museum alone justified the whole trip. The coastline drive along the Danish Riviera was serene and the seaside lunches were excellent. A relaxed, cultured few days I'd recommend to any couple.",
    createdAt: "2025-11-04",
    verified: false,
    authorCountry: "Spain",
  },
  {
    id: "review-14",
    packageId: "danish-riviera-north-zealand",
    authorName: "William Ashford",
    authorAvatar: avatar(5),
    rating: 5,
    title: "Understated luxury",
    body:
      "Hamlet's Kronborg Castle, the modern art at Louisiana and a boutique seaside hotel — this trip got the balance exactly right. The Frederiksborg Castle gardens were a tranquil surprise. Polished, refined and genuinely restful.",
    createdAt: "2026-03-21",
    verified: true,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-15",
    packageId: "danish-riviera-north-zealand",
    authorName: "Mette Nilsson",
    authorAvatar: avatar(60),
    rating: 5,
    title: "The art museum stole the show",
    body:
      "Louisiana Museum of Modern Art, perched right over the Øresund, is worth crossing a border for. Pair that with the grandeur of Frederiksborg and the breezy Riviera coast and you have a flawless couple's escape. Impeccably arranged.",
    createdAt: "2025-08-09",
    verified: true,
    authorCountry: "Sweden",
  },
  {
    id: "review-16",
    packageId: "danish-riviera-north-zealand",
    authorName: "Grace Whitfield",
    authorAvatar: avatar(33),
    rating: 5,
    title: "Elegant and effortless",
    body:
      "A short trip that felt indulgent without being over-scheduled. Walking the ramparts of Kronborg as the sea mist rolled in was magical, and the long lunch overlooking the water was the cherry on top. Highly recommended.",
    createdAt: "2026-01-15",
    verified: true,
    authorCountry: "United States",
  },

  /* ----------------------- bornholm-island-escape ---------------------- */
  {
    id: "review-17",
    packageId: "bornholm-island-escape",
    authorName: "Marie Dubois",
    authorAvatar: avatar(45),
    rating: 4,
    title: "The Baltic gem we'd return to",
    body:
      "Bornholm exceeded every expectation: smoked herring at the harbour, the round churches, and cycling between sunlit villages. The ferry connection was a touch tight on day one, but the island itself is pure magic and the local hosts were so warm.",
    createdAt: "2025-09-22",
    verified: true,
    authorCountry: "France",
  },
  {
    id: "review-18",
    packageId: "bornholm-island-escape",
    authorName: "Henrik Bakker",
    authorAvatar: avatar(11),
    rating: 5,
    title: "Denmark's sunniest secret",
    body:
      "From the dramatic ruins of Hammershus to the glassblowers and ceramic studios, Bornholm is a craftsman's paradise. The smokehouse lunch of fresh herring was unforgettable. Four days here recharged me completely.",
    createdAt: "2026-04-27",
    verified: true,
    authorCountry: "Netherlands",
  },
  {
    id: "review-19",
    packageId: "bornholm-island-escape",
    authorName: "Sofia Larsson",
    authorAvatar: avatar(24),
    rating: 5,
    title: "Round churches and rolling coast",
    body:
      "The medieval round church at Østerlars genuinely stopped me in my tracks, and the rugged northern cliffs are like nowhere else in Denmark. Cycling the coastal paths between fishing hamlets was the perfect way to slow down. A true eco escape.",
    createdAt: "2025-07-11",
    verified: false,
    authorCountry: "Sweden",
  },
  {
    id: "review-20",
    packageId: "bornholm-island-escape",
    authorName: "Robert Klein",
    authorAvatar: avatar(56),
    rating: 5,
    title: "Hammershus alone was worth it",
    body:
      "Standing among Northern Europe's largest castle ruins with the Baltic crashing below was breathtaking. Add in the food artisans, the smokehouses and the quiet beaches and you have a wonderfully restorative island break. Beautifully run.",
    createdAt: "2026-02-19",
    verified: true,
    authorCountry: "Germany",
  },

  /* --------------------- legoland-family-adventure --------------------- */
  {
    id: "review-21",
    packageId: "legoland-family-adventure",
    authorName: "Daniel Brandt",
    authorAvatar: avatar(7),
    rating: 5,
    title: "Best family trip we've taken",
    body:
      "Our two kids are still talking about Billund weeks later. The package timing meant we hit the big rides before the crowds, and the family-friendly hotel made the evenings genuinely relaxing. Stress-free planning is worth every krone.",
    createdAt: "2026-05-11",
    verified: true,
    authorCountry: "Germany",
  },
  {
    id: "review-22",
    packageId: "legoland-family-adventure",
    authorName: "Jessica Tan",
    authorAvatar: avatar(31),
    rating: 5,
    title: "Pure joy for the children",
    body:
      "Miniland left both kids open-mouthed and the dragon coaster was a hit with all of us. The skip-the-queue passes saved our sanity, and the nearby Lalandia water park on the rest day was a brilliant addition. Faultless for families.",
    createdAt: "2025-08-02",
    verified: true,
    authorCountry: "Canada",
  },
  {
    id: "review-23",
    packageId: "legoland-family-adventure",
    authorName: "Patrick Mooney",
    authorAvatar: avatar(48),
    rating: 4,
    title: "Kids in heaven",
    body:
      "LEGOLAND delivered everything our six-year-old hoped for and more. The hotel themed rooms were a lovely touch. It rained one afternoon which threw the schedule slightly, but the team adapted brilliantly and kept everyone smiling.",
    createdAt: "2025-10-30",
    verified: false,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-24",
    packageId: "legoland-family-adventure",
    authorName: "Anna Schmidt",
    authorAvatar: avatar(17),
    rating: 5,
    title: "Worth the trip to Billund",
    body:
      "Three nights with the kids and not a single 'I'm bored' the entire time. From the rides to building their own creations, they were endlessly entertained. As parents, having it all organised for us made it an actual holiday too.",
    createdAt: "2026-03-14",
    verified: true,
    authorCountry: "Germany",
  },

  /* ------------------------ new-nordic-food-tour ----------------------- */
  {
    id: "review-25",
    packageId: "new-nordic-food-tour",
    authorName: "Antoine Mercier",
    authorAvatar: avatar(9),
    rating: 5,
    title: "A foodie pilgrimage",
    body:
      "As a chef myself, I came with high hopes and left genuinely inspired. The Torvehallerne market tour, the foraging session and an unforgettable New Nordic tasting menu redefined what I thought Scandinavian cuisine could be. Five flawless days.",
    createdAt: "2026-04-09",
    verified: true,
    authorCountry: "France",
  },
  {
    id: "review-26",
    packageId: "new-nordic-food-tour",
    authorName: "Laura Bennett",
    authorAvatar: avatar(36),
    rating: 5,
    title: "Every meal was an event",
    body:
      "From smørrebrød workshops to a Michelin-level tasting menu, this tour was a non-stop celebration of Danish flavour. The coffee crawl through the city's best roasters was a delicious surprise. I ate my way through Copenhagen and loved every bite.",
    createdAt: "2025-09-05",
    verified: true,
    authorCountry: "United States",
  },
  {
    id: "review-27",
    packageId: "new-nordic-food-tour",
    authorName: "Carlos Fernández",
    authorAvatar: avatar(52),
    rating: 4,
    title: "Indulgent and educational",
    body:
      "Learning to balance acidity and seasonality straight from local chefs was fascinating. The market visit and the bakery tour for proper Danish pastries were highlights. A lot of food across five days — come hungry and you won't be disappointed.",
    createdAt: "2025-12-01",
    verified: true,
    authorCountry: "Spain",
  },
  {
    id: "review-28",
    packageId: "new-nordic-food-tour",
    authorName: "Emma Visser",
    authorAvatar: avatar(43),
    rating: 5,
    title: "The tasting menu blew me away",
    body:
      "A multi-course New Nordic dinner with paired natural wines was the meal of my life. Add the foraging walk and a hands-on smørrebrød class and you have the ultimate gastronomic week. Beautifully curated for serious food lovers.",
    createdAt: "2026-02-25",
    verified: false,
    authorCountry: "Netherlands",
  },

  /* ---------------------- cycling-through-denmark ---------------------- */
  {
    id: "review-29",
    packageId: "cycling-through-denmark",
    authorName: "Pieter de Vries",
    authorAvatar: avatar(14),
    rating: 5,
    title: "Cyclist's dream country",
    body:
      "Seven days of flat, beautifully signed cycle routes through Funen's countryside and along the coast. The daily luggage transfers meant we rode light and the route notes were faultless. As a Dutchman that's high praise — Denmark is built for bikes.",
    createdAt: "2025-08-21",
    verified: true,
    authorCountry: "Netherlands",
  },
  {
    id: "review-30",
    packageId: "cycling-through-denmark",
    authorName: "Claire Robinson",
    authorAvatar: avatar(29),
    rating: 5,
    title: "An unforgettable week in the saddle",
    body:
      "Rolling past golden fields, thatched villages and quiet fjords, then arriving to a cosy inn each evening — this was self-paced cycling at its finest. The e-bike upgrade made the longer days a breeze. I've never slept better.",
    createdAt: "2026-05-19",
    verified: true,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-31",
    packageId: "cycling-through-denmark",
    authorName: "Markus Weber",
    authorAvatar: avatar(40),
    rating: 4,
    title: "Superb routes, gentle terrain",
    body:
      "The GPS tracks and the bridge crossing onto the islands were highlights, and the bikes were excellent quality. We hit two rainy days mid-week, which is just Danish summer for you, but the inns were warm and welcoming every night.",
    createdAt: "2025-07-04",
    verified: false,
    authorCountry: "Germany",
  },
  {
    id: "review-32",
    packageId: "cycling-through-denmark",
    authorName: "Nora Haugen",
    authorAvatar: avatar(58),
    rating: 5,
    title: "Freedom on two wheels",
    body:
      "Starting in Odense and weaving across Funen at our own rhythm was liberating. Each day brought a new harbour, a new bakery and a new view. The route was challenging enough to feel earned but never exhausting. Loved every kilometre.",
    createdAt: "2026-03-30",
    verified: true,
    authorCountry: "Norway",
  },

  /* --------------------- danish-christmas-markets ---------------------- */
  {
    id: "review-33",
    packageId: "danish-christmas-markets",
    authorName: "Greta Hoffmann",
    authorAvatar: avatar(6),
    rating: 5,
    title: "The most magical Tivoli",
    body:
      "Tivoli Gardens decked out for Christmas, with thousands of twinkling lights and the scent of gløgg in the air, is something everyone should see once. We warmed up with mulled wine and æbleskiver between the market stalls. Pure festive joy.",
    createdAt: "2025-12-14",
    verified: true,
    authorCountry: "Germany",
  },
  {
    id: "review-34",
    packageId: "danish-christmas-markets",
    authorName: "Lucy Hammond",
    authorAvatar: avatar(25),
    rating: 5,
    title: "Hygge at its finest",
    body:
      "Wrapped up against the chill, drifting between the Nyhavn and Tivoli markets with gløgg in hand, was the cosiest weekend imaginable. The candlelit dinner and the handcrafted gifts made it unforgettable. Brilliant value for such a festive treat.",
    createdAt: "2025-12-08",
    verified: true,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-35",
    packageId: "danish-christmas-markets",
    authorName: "Frederik Madsen",
    authorAvatar: avatar(54),
    rating: 4,
    title: "Festive and affordable",
    body:
      "A lovely budget-friendly way to soak up the Danish Christmas spirit. The Nyhavn market by the colourful houses was postcard-perfect. It was bitterly cold one evening, so pack warm, but the gløgg and roasted almonds soon fixed that.",
    createdAt: "2025-11-28",
    verified: false,
    authorCountry: "Sweden",
  },
  {
    id: "review-36",
    packageId: "danish-christmas-markets",
    authorName: "Amélie Laurent",
    authorAvatar: avatar(20),
    rating: 5,
    title: "Christmas the Danish way",
    body:
      "From the glittering Tivoli displays to the artisan stalls, this short break captured everything I love about a Scandinavian winter. The æbleskiver with a dusting of sugar were addictive. Three perfectly festive days I'll treasure.",
    createdAt: "2025-12-21",
    verified: true,
    authorCountry: "France",
  },

  /* ----------------------- skagen-top-of-denmark ----------------------- */
  {
    id: "review-37",
    packageId: "skagen-top-of-denmark",
    authorName: "Ingrid Berg",
    authorAvatar: avatar(13),
    rating: 5,
    title: "Where two seas meet",
    body:
      "Standing at Grenen watching the Skagerrak and Kattegat collide in a line of foam was unforgettable. The luminous Skagen light that inspired so many painters is real and breathtaking. A serene, soul-soothing few days at the very top of Denmark.",
    createdAt: "2025-09-30",
    verified: true,
    authorCountry: "Norway",
  },
  {
    id: "review-38",
    packageId: "skagen-top-of-denmark",
    authorName: "George Hartley",
    authorAvatar: avatar(37),
    rating: 5,
    title: "Art, dunes and endless sky",
    body:
      "The Skagen Museum and its golden-age paintings, then the buried Råbjerg Mile migrating dunes — what a contrast in one trip. The yellow Skagen houses with red roofs are impossibly pretty. North Denmark surprised me at every turn.",
    createdAt: "2026-04-23",
    verified: true,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-39",
    packageId: "skagen-top-of-denmark",
    authorName: "Bram Janssen",
    authorAvatar: avatar(49),
    rating: 4,
    title: "Wild, windswept and wonderful",
    body:
      "Climbing the buried church tower and walking the vast Råbjerg Mile dunes felt like another world. The fresh seafood in the harbour town was superb. The wind off the cape is no joke, but that raw nature is exactly the appeal.",
    createdAt: "2025-07-26",
    verified: false,
    authorCountry: "Netherlands",
  },
  {
    id: "review-40",
    packageId: "skagen-top-of-denmark",
    authorName: "Victoria Moore",
    authorAvatar: avatar(2),
    rating: 5,
    title: "The light really is special",
    body:
      "I finally understood why the Skagen painters were so obsessed. Sunset over Grenen with the two seas merging was the most peaceful moment of my year. Add great food and warm hosts and this eco escape was flawless.",
    createdAt: "2026-01-09",
    verified: true,
    authorCountry: "United States",
  },

  /* ----------------------- mons-klint-south-zealand -------------------- */
  {
    id: "review-41",
    packageId: "mons-klint-south-zealand",
    authorName: "Felix Andersen",
    authorAvatar: avatar(16),
    rating: 5,
    title: "Those white cliffs are unreal",
    body:
      "The chalk cliffs of Møns Klint plunging into turquoise water look more Mediterranean than Danish. We hunted for fossils on the beach below and stargazed in the dark-sky reserve that night. Astonishing value for a quick two-day break.",
    createdAt: "2025-08-30",
    verified: true,
    authorCountry: "Sweden",
  },
  {
    id: "review-42",
    packageId: "mons-klint-south-zealand",
    authorName: "Hannah Wright",
    authorAvatar: avatar(32),
    rating: 4,
    title: "Big nature on a small budget",
    body:
      "Descending the wooden staircase to the foot of the cliffs was a workout, but the view back up was worth every step. The fossil hunting was a fun surprise. A short, sweet and affordable taste of South Zealand's wild side.",
    createdAt: "2025-10-07",
    verified: true,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-43",
    packageId: "mons-klint-south-zealand",
    authorName: "Matteo Ricci",
    authorAvatar: avatar(44),
    rating: 5,
    title: "Cliffs, fossils and starlight",
    body:
      "Møn is a Dark Sky Park, and after a day on the dazzling white cliffs the night sky was breathtaking. We even spotted ancient fossils in the chalk. Incredible that such a budget trip packs in this much beauty.",
    createdAt: "2026-05-02",
    verified: false,
    authorCountry: "Italy",
  },

  /* -------------------- complete-denmark-grand-tour -------------------- */
  {
    id: "review-44",
    packageId: "complete-denmark-grand-tour",
    authorName: "Margaret Sullivan",
    authorAvatar: avatar(1),
    rating: 5,
    title: "The trip of a lifetime",
    body:
      "Twelve days that moved seamlessly from Copenhagen's palaces to Funen's fairy-tale castles, Jutland's coast and the cliffs of Møn. The luxury hotels and private guides were impeccable throughout. If you want to truly see Denmark, this is it.",
    createdAt: "2025-09-18",
    verified: true,
    authorCountry: "United States",
  },
  {
    id: "review-45",
    packageId: "complete-denmark-grand-tour",
    authorName: "Edward Caldwell",
    authorAvatar: avatar(23),
    rating: 5,
    title: "Comprehensive and luxurious",
    body:
      "From Kronborg and the Viking ships to LEGOLAND, Skagen's light and the New Nordic dining, this grand tour left nothing out. The pacing across eleven nights was masterful, never exhausting. Worth every krone for such an all-encompassing experience.",
    createdAt: "2026-04-15",
    verified: true,
    authorCountry: "United Kingdom",
  },
  {
    id: "review-46",
    packageId: "complete-denmark-grand-tour",
    authorName: "Beatrice Lefèvre",
    authorAvatar: avatar(39),
    rating: 4,
    title: "Denmark, end to end",
    body:
      "We crossed the whole country in style, from the capital's canals to Bornholm's smokehouses and the windswept north. The private transfers and five-star stays were superb. Twelve days is a lot of ground to cover, but the memories more than justify it.",
    createdAt: "2025-11-12",
    verified: false,
    authorCountry: "France",
  },
  {
    id: "review-47",
    packageId: "complete-denmark-grand-tour",
    authorName: "Stefan Lindgren",
    authorAvatar: avatar(57),
    rating: 5,
    title: "Every region, beautifully done",
    body:
      "The grand tour wove together Zealand, Funen, Jutland and the islands into one flawless journey. Highlights for me were the Roskilde longships and the New Nordic tasting menu in Copenhagen. World-class guides from the first day to the last.",
    createdAt: "2026-02-11",
    verified: true,
    authorCountry: "Sweden",
  },

  /* --------------------- general / homepage carousel ------------------- */
  {
    id: "review-48",
    authorName: "Anders Solheim",
    authorAvatar: avatar(53),
    rating: 5,
    title: "Seamless from the first email",
    body:
      "I've booked plenty of trips, but this was the smoothest yet. Every detail was confirmed in advance, the local guides were knowledgeable and friendly, and nothing felt rushed. As a Norwegian neighbour I thought I knew Denmark — turns out there's always more to discover.",
    createdAt: "2025-08-15",
    verified: true,
    authorCountry: "Norway",
  },
  {
    id: "review-49",
    authorName: "Natalie Brooks",
    authorAvatar: avatar(35),
    rating: 5,
    title: "VisitDenmark Pro is the real deal",
    body:
      "Booking through them took all the stress out of planning a Scandinavian holiday. The customer support was responsive, the itineraries were thoughtfully designed, and every recommendation hit the mark. We're already planning our next Danish adventure with them.",
    createdAt: "2026-03-05",
    verified: true,
    authorCountry: "United States",
  },
  {
    id: "review-50",
    authorName: "Diego Moreno",
    authorAvatar: avatar(42),
    rating: 4,
    title: "Trustworthy and well organised",
    body:
      "After comparing several operators, VisitDenmark Pro stood out for clear pricing and genuine local expertise. Communication was excellent and everything ran like clockwork on the ground. A reliable partner for exploring Denmark — I'd happily book again.",
    createdAt: "2026-05-24",
    verified: false,
    authorCountry: "Spain",
  },
];

/** Reviews attached to a specific package. */
export const packageReviews: Review[] = reviews.filter((r) => Boolean(r.packageId));

/** Average rating across all seeded reviews (1 decimal). */
export const averageRating: number =
  Math.round(
    (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10
  ) / 10;
