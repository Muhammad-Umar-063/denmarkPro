/**
 * VisitDenmark Pro — DEMO data.
 *
 * Day-by-day itineraries for all 12 packages. `packageId` matches the package
 * `slug` exactly. Each package has exactly `durationDays` entries, ordered by
 * `dayNumber` (1..N). The final day's accommodation is "—" (check-out day).
 */
import type { ItineraryDay } from "@/data/types";

export const itineraries: ItineraryDay[] = [
  /* ----------------- 1. Copenhagen City Escape (3d/2n) ----------------- */
  {
    packageId: "copenhagen-city-escape",
    dayNumber: 1,
    title: "Day 1 — Arrival & Nyhavn by Night",
    description:
      "Arrive in Copenhagen and settle into your central hotel before a relaxed afternoon stroll along the colourful 17th-century quays of Nyhavn. As dusk falls, join a welcome canal-side dinner and toast the start of your Danish city break with the locals.",
    meals: ["Dinner"],
    accommodation: "Hotel Skt. Petri, Copenhagen",
  },
  {
    packageId: "copenhagen-city-escape",
    dayNumber: 2,
    title: "Day 2 — Royal Copenhagen & Tivoli Gardens",
    description:
      "A guided morning walk takes in Amalienborg Palace, the Marble Church and the Little Mermaid before lunch in the buzzing Torvehallerne food market. The afternoon is yours to wander Strøget, ending with an enchanting evening at the historic Tivoli Gardens.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel Skt. Petri, Copenhagen",
  },
  {
    packageId: "copenhagen-city-escape",
    dayNumber: 3,
    title: "Day 3 — Christiania, Coffee & Farewell",
    description:
      "Spend a final laid-back morning cycling through the design district and exploring the free-spirited streets of Christiania. After a last Danish pastry and specialty coffee, transfer to the airport in good time for your departure.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* ----------------- 2. Fairy Tale Denmark (4d/3n) ----------------- */
  {
    packageId: "fairy-tale-denmark",
    dayNumber: 1,
    title: "Day 1 — Copenhagen to Odense, Andersen's City",
    description:
      "Travel west across the Great Belt Bridge to Odense, birthplace of Hans Christian Andersen. Check in to your half-timbered old-town hotel and meet your storyteller guide over a welcome dinner of classic Funen fare.",
    meals: ["Dinner"],
    accommodation: "Hotel Knudsens Gaard, Odense",
  },
  {
    packageId: "fairy-tale-denmark",
    dayNumber: 2,
    title: "Day 2 — The Hans Christian Andersen Quarter",
    description:
      "Step inside the immersive H.C. Andersen Museum and wander the cobbled lanes of the writer's childhood neighbourhood. The afternoon brings a visit to the riverside Funen Village open-air museum, where 19th-century rural Denmark comes vividly to life.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel Knudsens Gaard, Odense",
  },
  {
    packageId: "fairy-tale-denmark",
    dayNumber: 3,
    title: "Day 3 — Egeskov Castle & Gardens",
    description:
      "Journey to the magnificent moated Renaissance castle of Egeskov, one of Europe's best-preserved. Explore its grand halls, vintage vehicle collection and labyrinthine gardens before a leisurely castle-grounds picnic lunch.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "Hotel Knudsens Gaard, Odense",
  },
  {
    packageId: "fairy-tale-denmark",
    dayNumber: 4,
    title: "Day 4 — Storybook Farewell",
    description:
      "Enjoy a final breakfast and a gentle walk through Odense's flower-lined river park. Collect a few marzipan treats from a traditional confectioner before your return transfer toward Copenhagen.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* ----------------- 3. Viking Footsteps (5d/4n) ----------------- */
  {
    packageId: "viking-footsteps",
    dayNumber: 1,
    title: "Day 1 — Arrival in Roskilde, Seat of Kings",
    description:
      "Arrive in the ancient Viking capital of Roskilde on Zealand's fjord. After checking in, take an orientation walk past the UNESCO-listed cathedral before a hearty Norse-inspired welcome feast.",
    meals: ["Dinner"],
    accommodation: "Comwell Roskilde",
  },
  {
    packageId: "viking-footsteps",
    dayNumber: 2,
    title: "Day 2 — Viking Ship Museum & Fjord Sailing",
    description:
      "Discover five original Viking longships at the Viking Ship Museum, then pull on the oars yourself aboard a reconstructed vessel on Roskilde Fjord. The afternoon workshop covers rope-making and authentic shipbuilding crafts.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Comwell Roskilde",
  },
  {
    packageId: "viking-footsteps",
    dayNumber: 3,
    title: "Day 3 — Trelleborg Ring Fortress",
    description:
      "Travel to the remarkable circular Trelleborg fortress, built by Harald Bluetooth around 980 AD. Walk the reconstructed longhouse and ramparts with an archaeologist before an evening of Viking storytelling and mead by the fire.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "Hotel Frederik II, Slagelse",
  },
  {
    packageId: "viking-footsteps",
    dayNumber: 4,
    title: "Day 4 — Lejre Land of Legends",
    description:
      "Spend the day at Lejre, a living Iron Age and Viking settlement where you can try archery, forge work and dyeing with natural plants. The hands-on experience offers a vivid sense of everyday life a thousand years ago.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Comwell Roskilde",
  },
  {
    packageId: "viking-footsteps",
    dayNumber: 5,
    title: "Day 5 — Sagas & Farewell",
    description:
      "After breakfast, browse the runestone replicas and pick up a hand-forged souvenir from the museum shop. A final fjord-side moment precedes your transfer back toward Copenhagen.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* ----------- 4. Danish Riviera & North Zealand (3d/2n) ----------- */
  {
    packageId: "danish-riviera-north-zealand",
    dayNumber: 1,
    title: "Day 1 — Coastal Arrival in Helsingør",
    description:
      "Drive north along the elegant Danish Riviera to Helsingør, checking in to a refined seaside hotel with views across the Øresund to Sweden. Settle in with a sparkling welcome reception and a gourmet harbour dinner.",
    meals: ["Dinner"],
    accommodation: "Marienlyst Strandhotel, Helsingør",
  },
  {
    packageId: "danish-riviera-north-zealand",
    dayNumber: 2,
    title: "Day 2 — Kronborg Castle & Louisiana Museum",
    description:
      "Tour the Renaissance ramparts of Kronborg, the UNESCO-listed castle made famous as Shakespeare's Elsinore. In the afternoon, immerse yourself in modern masterpieces at the celebrated Louisiana Museum of Modern Art overlooking the sound.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Marienlyst Strandhotel, Helsingør",
  },
  {
    packageId: "danish-riviera-north-zealand",
    dayNumber: 3,
    title: "Day 3 — Fredensborg Gardens & Departure",
    description:
      "Stroll the baroque gardens of Fredensborg Palace, the royal family's spring residence, before a farewell coastal coffee. Your private transfer returns you to Copenhagen at your leisure.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* ----------------- 5. Bornholm Island Escape (4d/3n) ----------------- */
  {
    packageId: "bornholm-island-escape",
    dayNumber: 1,
    title: "Day 1 — Crossing to the Sunshine Island",
    description:
      "Travel by train and high-speed ferry to Bornholm, the Baltic gem known for its long sunshine hours. Check in to your harbour-front guesthouse in Rønne and unwind with a smoked-herring supper, a true island speciality.",
    meals: ["Dinner"],
    accommodation: "Hotel GSH, Rønne",
  },
  {
    packageId: "bornholm-island-escape",
    dayNumber: 2,
    title: "Day 2 — Round Churches & Rocky Coast",
    description:
      "Explore Bornholm's mysterious medieval round churches and the dramatic granite cliffs around Helligdomsklipperne. A coastal walk leads to the ruins of Hammershus, northern Europe's largest medieval fortress.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel GSH, Rønne",
  },
  {
    packageId: "bornholm-island-escape",
    dayNumber: 3,
    title: "Day 3 — Smokehouses, Glass & Forest",
    description:
      "Sample the island's famed craft scene with visits to a traditional smokehouse and a glassblowing studio in arty Svaneke. The afternoon offers a gentle hike through the lush Almindingen forest to the Echo Valley.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "Hotel GSH, Rønne",
  },
  {
    packageId: "bornholm-island-escape",
    dayNumber: 4,
    title: "Day 4 — Sea Air & Farewell",
    description:
      "Take a final beach walk on the soft white sands of Dueodde before collecting locally made caramels for the road. The return ferry and rail journey brings you back to the mainland.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* ------------- 6. LEGOLAND Family Adventure (4d/3n) ------------- */
  {
    packageId: "legoland-family-adventure",
    dayNumber: 1,
    title: "Day 1 — Welcome to Billund",
    description:
      "Arrive in Billund, the home of LEGO, and check in to a playful family hotel right by the park. Spend the afternoon at the interactive LEGO House, the 'Home of the Brick', before a relaxed family-friendly dinner.",
    meals: ["Dinner"],
    accommodation: "LEGOLAND Hotel, Billund",
  },
  {
    packageId: "legoland-family-adventure",
    dayNumber: 2,
    title: "Day 2 — A Full Day at LEGOLAND",
    description:
      "Dive into a full day of rides and adventures across LEGOLAND Billund, from Miniland's tiny worlds to the Polar X-plorer coaster. The kids can earn a driving licence at LEGO City while the whole family marvels at millions of bricks.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "LEGOLAND Hotel, Billund",
  },
  {
    packageId: "legoland-family-adventure",
    dayNumber: 3,
    title: "Day 3 — WOW Park & Lalandia Splash",
    description:
      "Swing through the treetops at the adventurous WOW Park before an afternoon of slides and tropical fun at the Lalandia Aquadome. Round off the day with a build-your-own-burger family dinner.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "LEGOLAND Hotel, Billund",
  },
  {
    packageId: "legoland-family-adventure",
    dayNumber: 4,
    title: "Day 4 — One Last Build & Farewell",
    description:
      "Enjoy a final character breakfast and a last spin on a favourite ride. Pick up a special set from the LEGO store before your departure transfer.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* ----------------- 7. New Nordic Food Tour (5d/4n) ----------------- */
  {
    packageId: "new-nordic-food-tour",
    dayNumber: 1,
    title: "Day 1 — Tastes of Copenhagen",
    description:
      "Check in to a stylish boutique hotel and meet your culinary guide for an introduction to the New Nordic philosophy. The evening opens with a tasting menu showcasing foraged and seasonal Danish ingredients.",
    meals: ["Dinner"],
    accommodation: "Hotel Sanders, Copenhagen",
  },
  {
    packageId: "new-nordic-food-tour",
    dayNumber: 2,
    title: "Day 2 — Markets & Smørrebrød Masterclass",
    description:
      "Browse the artisan stalls of Torvehallerne before a hands-on smørrebrød masterclass with a Danish chef. The afternoon includes a craft-brewery visit in the Meatpacking District and a guided street-food crawl.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "Hotel Sanders, Copenhagen",
  },
  {
    packageId: "new-nordic-food-tour",
    dayNumber: 3,
    title: "Day 3 — Farm to Fjord",
    description:
      "Head into the Zealand countryside to meet organic farmers and a renowned cheesemaker, tasting as you go. A foraging walk with an expert reveals the wild herbs and berries at the heart of the Nordic kitchen.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel Sanders, Copenhagen",
  },
  {
    packageId: "new-nordic-food-tour",
    dayNumber: 4,
    title: "Day 4 — Coffee, Pastry & Fine Dining",
    description:
      "Compare brews on a specialty-coffee tour and learn the secrets of the perfect flaky wienerbrød at a heritage bakery. The day culminates in a celebrated multi-course dinner at a leading New Nordic restaurant.",
    meals: ["Breakfast", "Dinner"],
    accommodation: "Hotel Sanders, Copenhagen",
  },
  {
    packageId: "new-nordic-food-tour",
    dayNumber: 5,
    title: "Day 5 — Sweet Farewell",
    description:
      "Savour a final Danish breakfast and pick up artisan chocolates and aquavit to take home. Your transfer to the airport is arranged at a time to suit your flight.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* --------------- 8. Cycling Through Denmark (7d/6n) --------------- */
  {
    packageId: "cycling-through-denmark",
    dayNumber: 1,
    title: "Day 1 — Odense Saddle-Up",
    description:
      "Arrive in cycle-friendly Odense, collect your fitted touring bike and complete a route briefing. A gentle warm-up loop along the river park eases you in before a carb-loading welcome dinner.",
    meals: ["Dinner"],
    accommodation: "First Hotel Grand, Odense",
  },
  {
    packageId: "cycling-through-denmark",
    dayNumber: 2,
    title: "Day 2 — Funen's Garden Country",
    description:
      "Pedal south through the rolling orchards and manor estates that earn Funen its 'Garden of Denmark' nickname. A picnic lunch among the apple trees fuels the gentle ride to a cosy village inn.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel Faaborg, Faaborg",
  },
  {
    packageId: "cycling-through-denmark",
    dayNumber: 3,
    title: "Day 3 — The South Funen Archipelago",
    description:
      "Ride to the harbour at Svendborg and cross by ferry to the idyllic island of Ærø, with its candy-coloured cottages. Cycle the car-light lanes to Ærøskøbing, one of Denmark's best-preserved old towns.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "Hotel Ærøhus, Ærøskøbing",
  },
  {
    packageId: "cycling-through-denmark",
    dayNumber: 4,
    title: "Day 4 — Island Lanes & Beach Huts",
    description:
      "A relaxed island day winds past iconic bathing huts, lighthouses and white-sand beaches. There is plenty of time for a swim and fresh seafood lunch before settling in for the night.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel Ærøhus, Ærøskøbing",
  },
  {
    packageId: "cycling-through-denmark",
    dayNumber: 5,
    title: "Day 5 — Back to the Mainland",
    description:
      "Return by ferry and ride the coastal path toward the historic town of Faaborg, with its merchant houses and cobbled square. The flat terrain makes for easy, scenic kilometres along the fjord.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel Faaborg, Faaborg",
  },
  {
    packageId: "cycling-through-denmark",
    dayNumber: 6,
    title: "Day 6 — Manor Houses & Forest Trails",
    description:
      "The penultimate stage threads through beech forests and past grand manor houses back toward Odense. Toast your achievement at a farewell dinner celebrating six days in the saddle.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "First Hotel Grand, Odense",
  },
  {
    packageId: "cycling-through-denmark",
    dayNumber: 7,
    title: "Day 7 — Final Spin & Farewell",
    description:
      "Enjoy a final breakfast and a leisurely ride to return your bike. With panniers packed, transfer onward whenever you are ready.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* --------------- 9. Danish Christmas Markets (3d/2n) --------------- */
  {
    packageId: "danish-christmas-markets",
    dayNumber: 1,
    title: "Day 1 — Arrival & Tivoli's Christmas Lights",
    description:
      "Arrive in a festively lit Copenhagen and check in to your cosy central hotel. As evening sets in, step into the magical Christmas in Tivoli, sipping gløgg amid thousands of twinkling lights and a glittering market.",
    meals: ["Dinner"],
    accommodation: "Wakeup Copenhagen, Borgergade",
  },
  {
    packageId: "danish-christmas-markets",
    dayNumber: 2,
    title: "Day 2 — Markets, Hygge & Æbleskiver",
    description:
      "Wander the seasonal stalls of Nyhavn and Kongens Nytorv, browsing handmade decorations and warming up with æbleskiver. A guided 'hygge' walk reveals how Danes embrace cosiness through the darkest month.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Wakeup Copenhagen, Borgergade",
  },
  {
    packageId: "danish-christmas-markets",
    dayNumber: 3,
    title: "Day 3 — Last Treats & Farewell",
    description:
      "Pick up final gifts and traditional Christmas candy along Strøget before your departure. A last cup of warm gløgg sends you off in true Danish festive spirit.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* --------------- 10. Skagen & Top of Denmark (4d/3n) --------------- */
  {
    packageId: "skagen-top-of-denmark",
    dayNumber: 1,
    title: "Day 1 — North to the Light of Skagen",
    description:
      "Arrive via Aalborg and journey to Skagen, the artists' town at Denmark's northernmost tip. Settle into a classic seaside hotel and enjoy a fresh-fish dinner as the famous luminous light fades over the dunes.",
    meals: ["Dinner"],
    accommodation: "Color Hotel Skagen",
  },
  {
    packageId: "skagen-top-of-denmark",
    dayNumber: 2,
    title: "Day 2 — Grenen & the Meeting of Two Seas",
    description:
      "Ride the sandormen tractor-bus to Grenen, the slender sandbar where the Skagerrak and Kattegat seas collide in churning waves. The afternoon brings the Skagen Painters' luminous works to life at the town's celebrated art museum.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Color Hotel Skagen",
  },
  {
    packageId: "skagen-top-of-denmark",
    dayNumber: 3,
    title: "Day 3 — Råbjerg Mile & Buried Church",
    description:
      "Climb the shifting sands of Råbjerg Mile, the largest migrating dune in northern Europe. Visit the eerie Tilsandede Kirke, a church tower half-swallowed by sand, before a coastal seafood dinner.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "Color Hotel Skagen",
  },
  {
    packageId: "skagen-top-of-denmark",
    dayNumber: 4,
    title: "Day 4 — Coastal Farewell",
    description:
      "Take a final walk along the yellow-housed lanes that inspired generations of painters. Collect a jar of local sea salt before your return transfer toward Aalborg.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* --------------- 11. Møns Klint & South Zealand (2d/1n) --------------- */
  {
    packageId: "mons-klint-south-zealand",
    dayNumber: 1,
    title: "Day 1 — White Cliffs of Møn",
    description:
      "Drive south from Copenhagen to the breathtaking chalk cliffs of Møns Klint, plunging 120 metres into a turquoise sea. Descend the wooden staircase to hunt for fossils on the beach, then check in to a charming countryside inn.",
    meals: ["Lunch", "Dinner"],
    accommodation: "Hotel Frederiksminde, Præstø",
  },
  {
    packageId: "mons-klint-south-zealand",
    dayNumber: 2,
    title: "Day 2 — Dark Skies & Departure",
    description:
      "After breakfast, explore the GeoCenter Møns Klint and the island's Dark Sky reserve viewpoints, famed for some of Scandinavia's clearest night skies. A scenic drive returns you to Copenhagen by afternoon.",
    meals: ["Breakfast"],
    accommodation: "—",
  },

  /* ------------- 12. Complete Denmark Grand Tour (12d/11n) ------------- */
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 1,
    title: "Day 1 — Grand Arrival in Copenhagen",
    description:
      "Begin your epic journey in the Danish capital with a private transfer to a five-star hotel. Meet your tour director over a welcome dinner overlooking the harbour and preview the wonders of the days ahead.",
    meals: ["Dinner"],
    accommodation: "Nimb Hotel, Copenhagen",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 2,
    title: "Day 2 — Royal & Modern Copenhagen",
    description:
      "A full day tour spans Amalienborg, Rosenborg Castle and the design houses of the capital. The evening is free to savour the city's New Nordic dining or the glittering lights of Tivoli Gardens.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Nimb Hotel, Copenhagen",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 3,
    title: "Day 3 — The Danish Riviera & Kronborg",
    description:
      "Travel up the coast to Kronborg Castle, Shakespeare's Elsinore, and the world-class Louisiana Museum of Modern Art. Return through the elegant fishing villages of the Øresund shore.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Nimb Hotel, Copenhagen",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 4,
    title: "Day 4 — Roskilde & the Vikings",
    description:
      "Discover the royal cathedral and the longships of the Viking Ship Museum in Roskilde. A short crossing of the Great Belt Bridge brings you to Funen for the night, with a manor-house dinner to follow.",
    meals: ["Breakfast", "Dinner"],
    accommodation: "Hotel Knudsens Gaard, Odense",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 5,
    title: "Day 5 — Odense & Egeskov Castle",
    description:
      "Walk in the footsteps of Hans Christian Andersen through historic Odense, then marvel at the fairy-tale moated Egeskov Castle. Its grand gardens and vintage collections make for an unforgettable afternoon.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel Knudsens Gaard, Odense",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 6,
    title: "Day 6 — Across to Jutland & LEGO House",
    description:
      "Continue west into Jutland with a stop at the iconic LEGO House in Billund, the 'Home of the Brick'. The journey ends in handsome Aarhus, Denmark's vibrant second city, for a two-night stay.",
    meals: ["Breakfast", "Dinner"],
    accommodation: "Hotel Royal, Aarhus",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 7,
    title: "Day 7 — Aarhus, ARoS & Old Town",
    description:
      "Explore the rainbow-panorama rooftop of the ARoS art museum and step back in time at Den Gamle By open-air museum. The afternoon is free to enjoy the city's celebrated Latin Quarter cafés.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Hotel Royal, Aarhus",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 8,
    title: "Day 8 — Fjord Country to Skagen",
    description:
      "Drive north through the dramatic Limfjord landscapes to Skagen at Denmark's very tip. Witness the special light that drew the Skagen Painters and dine on the day's fresh catch by the harbour.",
    meals: ["Breakfast", "Dinner"],
    accommodation: "Color Hotel Skagen",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 9,
    title: "Day 9 — Grenen & the Top of Denmark",
    description:
      "Stand where two seas meet at Grenen and climb the vast migrating dune of Råbjerg Mile. The art museum and yellow-house lanes complete a memorable day at the northern frontier.",
    meals: ["Breakfast", "Lunch"],
    accommodation: "Color Hotel Skagen",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 10,
    title: "Day 10 — South to Ribe, Denmark's Oldest Town",
    description:
      "Travel down the west coast to enchanting Ribe, founded in the Viking Age and watched over by the night watchman. Wander its crooked medieval streets and visit the Viking Centre before a cosy inn dinner.",
    meals: ["Breakfast", "Dinner"],
    accommodation: "Hotel Dagmar, Ribe",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 11,
    title: "Day 11 — Return to Copenhagen & Grand Farewell",
    description:
      "Journey back across Funen and Zealand to the capital, with scenic stops along the way. A celebratory gala dinner marks the finale of your grand tour of Denmark.",
    meals: ["Breakfast", "Dinner"],
    accommodation: "Nimb Hotel, Copenhagen",
  },
  {
    packageId: "complete-denmark-grand-tour",
    dayNumber: 12,
    title: "Day 12 — Departure",
    description:
      "Enjoy a final leisurely breakfast and last-minute shopping along Strøget. Your private transfer delivers you to the airport in good time for your onward flight.",
    meals: ["Breakfast"],
    accommodation: "—",
  },
];
