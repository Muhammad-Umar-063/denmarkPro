/**
 * VisitDenmark Pro — DEMO seed data: Destinations.
 *
 * Sixteen real Danish destinations with accurate coordinates and polished,
 * tourism-voice copy. Images are pulled from the centralized helper in
 * /src/lib/images.ts so production can swap in licensed photography later.
 */

import type { Destination } from "@/data/types";
import { img, PHOTOS } from "@/lib/images";

export const destinations: Destination[] = [
  {
    id: "copenhagen",
    slug: "copenhagen",
    name: "Copenhagen",
    region: "Capital Region",
    shortDesc:
      "Denmark's effortlessly cool capital, where royal heritage, harbour swims and world-class dining meet on two wheels.",
    longDesc:
      "Stroll the candy-coloured quays of Nyhavn, ride the historic wooden coasters at Tivoli Gardens, and pay your respects to The Little Mermaid on the Langelinie promenade. Beyond the postcards, Copenhagen is a living lab of hygge and design — pedal past Amalienborg Palace, graze the stalls of Reffen street-food market, and discover why this is the spiritual home of the New Nordic kitchen.",
    heroImage: img(PHOTOS.city[0], 1600),
    gallery: [
      img(PHOTOS.city[1]),
      img(PHOTOS.city[3]),
      img(PHOTOS.misc[2]),
      img(PHOTOS.food[0]),
    ],
    lat: 55.6761,
    lng: 12.5683,
    featured: true,
    attractions: [
      {
        name: "Nyhavn",
        description:
          "The iconic 17th-century canal lined with gabled townhouses, wooden ships and waterside cafés that defines Copenhagen's postcard image.",
        photo: img(PHOTOS.city[1]),
        lat: 55.6797,
        lng: 12.5912,
      },
      {
        name: "Tivoli Gardens",
        description:
          "One of the world's oldest amusement parks, blending vintage rides, lush gardens and twinkling evening lights in the heart of the city.",
        photo: img(PHOTOS.city[3]),
        lat: 55.6736,
        lng: 12.5683,
      },
      {
        name: "The Little Mermaid",
        description:
          "The bronze statue inspired by Hans Christian Andersen's fairy tale, perched on a rock along the scenic Langelinie waterfront.",
        photo: img(PHOTOS.misc[2]),
        lat: 55.6929,
        lng: 12.5993,
      },
      {
        name: "Amalienborg Palace",
        description:
          "The winter home of the Danish royal family, four rococo palaces framing an octagonal square with a daily changing of the guard.",
        photo: img(PHOTOS.city[6]),
        lat: 55.6840,
        lng: 12.5934,
      },
    ],
    localTips: [
      "Rent a bike — Copenhagen is flat and far quicker to explore on two wheels than by car.",
      "Buy a Copenhagen Card for free public transport and entry to most major attractions.",
      "Pack a swimsuit in summer for a dip at the clean Islands Brygge harbour baths.",
    ],
  },
  {
    id: "aarhus",
    slug: "aarhus",
    name: "Aarhus",
    region: "Central Denmark",
    shortDesc:
      "A youthful coastal city pairing cutting-edge art and architecture with cobbled Latin Quarter charm.",
    longDesc:
      "Aarhus rewards the curious. Walk through the rainbow panorama of Olafur Eliasson's circular skywalk atop the ARoS art museum, then step back in time at Den Gamle By, a living open-air museum of reconstructed Danish townhouses. With Denmark's largest student population, the city hums with cafés, harbourfront bathing and the leafy escape of Marselisborg forests just minutes away.",
    heroImage: img(PHOTOS.city[4], 1600),
    gallery: [
      img(PHOTOS.city[6]),
      img(PHOTOS.city[3]),
      img(PHOTOS.misc[4]),
    ],
    lat: 56.1629,
    lng: 10.2039,
    featured: true,
    attractions: [
      {
        name: "ARoS Aarhus Art Museum",
        description:
          "A landmark art museum crowned by Olafur Eliasson's 'Your Rainbow Panorama', a circular rooftop walkway in every colour of the spectrum.",
        photo: img(PHOTOS.city[6]),
        lat: 56.1532,
        lng: 10.1995,
      },
      {
        name: "Den Gamle By",
        description:
          "An award-winning open-air town museum of relocated half-timbered houses recreating Danish urban life across the centuries.",
        photo: img(PHOTOS.city[3]),
        lat: 56.1614,
        lng: 10.1936,
      },
      {
        name: "Latin Quarter",
        description:
          "Aarhus's oldest district, a maze of cobbled lanes packed with independent boutiques, cosy cafés and candlelit wine bars.",
        photo: img(PHOTOS.city[5]),
        lat: 56.1577,
        lng: 10.2103,
      },
      {
        name: "Marselisborg Forests",
        description:
          "A sweep of beech woodland, deer park and beach south of the centre, ideal for a coastal walk or a summer swim.",
        photo: img(PHOTOS.nature[2]),
        lat: 56.1316,
        lng: 10.2156,
      },
    ],
    localTips: [
      "Time your ARoS visit for sunset, when the rainbow walkway glows over the city.",
      "The Latin Quarter is best explored on foot — the cobbles are tough on wheeled luggage.",
      "Students mean cheap eats: look for lunch deals around the university and harbour.",
    ],
  },
  {
    id: "odense",
    slug: "odense",
    name: "Odense",
    region: "Funen",
    shortDesc:
      "The fairytale heart of Funen and birthplace of Hans Christian Andersen, full of cobbled lanes and storybook charm.",
    longDesc:
      "Odense lives and breathes the legacy of its most famous son. Wander the cobbled old town to the colourful H.C. Andersen House and the immersive museum quarter that brings The Ugly Duckling and The Little Match Girl to life. Compact and walkable, the city blends half-timbered courtyards, riverside walks along the Odense Å, and a buzzing food scene at the historic Storms Pakhus market hall.",
    heroImage: img(PHOTOS.city[5], 1600),
    gallery: [
      img(PHOTOS.city[3]),
      img(PHOTOS.misc[6]),
      img(PHOTOS.city[1]),
    ],
    lat: 55.4038,
    lng: 10.4024,
    featured: true,
    attractions: [
      {
        name: "H.C. Andersen House",
        description:
          "An imaginative museum on the writer's birthplace, weaving his fairy tales through interactive gardens and dreamlike exhibition spaces.",
        photo: img(PHOTOS.city[3]),
        lat: 55.3962,
        lng: 10.3919,
      },
      {
        name: "Odense Old Town",
        description:
          "A cluster of cobbled streets and colourful half-timbered houses around the cathedral, perfect for a leisurely afternoon wander.",
        photo: img(PHOTOS.city[1]),
        lat: 55.3957,
        lng: 10.3886,
      },
      {
        name: "Storms Pakhus",
        description:
          "A buzzing street-food market in a converted warehouse, serving everything from Nordic small plates to global comfort food.",
        photo: img(PHOTOS.food[3]),
        lat: 55.4015,
        lng: 10.3826,
      },
      {
        name: "Odense Å Riverside Walk",
        description:
          "A green riverside trail winding from the city centre out to the open-air Funen Village museum, popular for cycling and picnics.",
        photo: img(PHOTOS.nature[1]),
        lat: 55.3884,
        lng: 10.3955,
      },
    ],
    localTips: [
      "Buy a combined ticket if you plan to visit several H.C. Andersen attractions.",
      "Everything central is walkable — leave the car and follow the brass footprints of the old town trail.",
      "Storms Pakhus gets busy at weekend lunchtimes; arrive early for a table.",
    ],
  },
  {
    id: "aalborg",
    slug: "aalborg",
    name: "Aalborg",
    region: "North Denmark",
    shortDesc:
      "A reinvented industrial port turned cultural hotspot, threading waterfront promenades with deep Viking history.",
    longDesc:
      "Once a working harbour, Aalborg has transformed its waterfront into one of Denmark's most striking urban spaces, anchored by the sail-shaped Utzon Center and a sweeping riverside promenade. Just outside town, climb the grassy slopes of Lindholm Høje to walk among hundreds of stone-set Viking and Iron Age graves, with sweeping views over the Limfjord that has shaped the city for a thousand years.",
    heroImage: img(PHOTOS.city[2], 1600),
    gallery: [
      img(PHOTOS.coast[3]),
      img(PHOTOS.city[6]),
      img(PHOTOS.nature[6]),
    ],
    lat: 57.0488,
    lng: 9.9217,
    featured: false,
    attractions: [
      {
        name: "Utzon Center",
        description:
          "A waterfront cultural centre designed by Jørn Utzon, architect of the Sydney Opera House, celebrating design and architecture.",
        photo: img(PHOTOS.coast[3]),
        lat: 57.0473,
        lng: 9.9303,
      },
      {
        name: "Lindholm Høje",
        description:
          "A haunting Viking and Iron Age burial ground of nearly 700 graves laid out in stone ship settings on a hill above the Limfjord.",
        photo: img(PHOTOS.nature[6]),
        lat: 57.0581,
        lng: 9.9162,
      },
      {
        name: "Aalborg Waterfront Promenade",
        description:
          "A revitalised riverside boardwalk lined with cafés, public art and bathing spots stretching along the Limfjord shore.",
        photo: img(PHOTOS.coast[2]),
        lat: 57.0508,
        lng: 9.9189,
      },
    ],
    localTips: [
      "Lindholm Høje is best reached by bus or bike, a short trip across the fjord from the centre.",
      "Jomfru Ane Gade is the city's famous pub street — lively at night, quiet by day.",
      "Bring a jacket: the Limfjord breeze can be brisk even in summer.",
    ],
  },
  {
    id: "skagen",
    slug: "skagen",
    name: "Skagen",
    region: "North Denmark",
    shortDesc:
      "Denmark's luminous northern tip, where two seas collide and the legendary Skagen light drew a generation of painters.",
    longDesc:
      "At Grenen, the very top of Denmark, the Skagerrak and Kattegat seas meet in a frothy line you can straddle with one foot in each. This windswept landscape of shifting dunes and yellow-washed cottages once captivated the Skagen Painters, lured by a famously golden light you can still chase at sunset. Cycle the heathlands, visit the buried Sand-Covered Church, and feast on fresh-caught seafood in the bustling harbour.",
    heroImage: img(PHOTOS.coast[0], 1600),
    gallery: [
      img(PHOTOS.coast[1]),
      img(PHOTOS.nature[7]),
      img(PHOTOS.coast[2]),
      img(PHOTOS.nature[3]),
    ],
    lat: 57.7211,
    lng: 10.5839,
    featured: true,
    attractions: [
      {
        name: "Grenen",
        description:
          "The northernmost sandy spit where the Skagerrak and Kattegat seas visibly clash, letting you stand with a foot in each sea.",
        photo: img(PHOTOS.coast[1]),
        lat: 57.7456,
        lng: 10.6411,
      },
      {
        name: "The Sand-Covered Church",
        description:
          "A whitewashed medieval church tower emerging from drifting dunes, all that remains after sand engulfed the building.",
        photo: img(PHOTOS.nature[7]),
        lat: 57.7196,
        lng: 10.5710,
      },
      {
        name: "Skagens Museum",
        description:
          "The home of the Skagen Painters' golden-age works, capturing the unique luminous light that drew artists here in the 1800s.",
        photo: img(PHOTOS.misc[4]),
        lat: 57.7263,
        lng: 10.5891,
      },
      {
        name: "Skagen Harbour",
        description:
          "A working fishing port where you can watch the catch come in and dine on freshly landed seafood at the quayside.",
        photo: img(PHOTOS.coast[2]),
        lat: 57.7140,
        lng: 10.5803,
      },
    ],
    localTips: [
      "Take the 'Sandormen' tractor-bus to the tip of Grenen if you'd rather not walk the soft sand.",
      "Visit at sunset to see the famous Skagen light the painters chased.",
      "Book seafood restaurants ahead in July — the town fills up fast in high summer.",
    ],
  },
  {
    id: "bornholm",
    slug: "bornholm",
    name: "Bornholm",
    region: "Bornholm",
    shortDesc:
      "A sun-soaked Baltic island of round churches, granite cliffs and smokehouse herring known as Denmark's culinary jewel.",
    longDesc:
      "Set far out in the Baltic, Bornholm feels like a country of its own. Explore the four whitewashed round churches that doubled as medieval fortresses, climb to the dramatic ruins of Hammershus, Northern Europe's largest castle ruin, and follow your nose to traditional smokehouses serving golden smoked herring. With more sunshine than anywhere else in Denmark, sandy southern beaches and a thriving artisan food culture, the island is pure escape.",
    heroImage: img(PHOTOS.coast[2], 1600),
    gallery: [
      img(PHOTOS.nature[7]),
      img(PHOTOS.coast[0]),
      img(PHOTOS.nature[2]),
      img(PHOTOS.coast[1]),
    ],
    lat: 55.1,
    lng: 14.7,
    featured: true,
    attractions: [
      {
        name: "Hammershus",
        description:
          "Northern Europe's largest castle ruin, its weathered stone walls dramatically perched on a cliff above the Baltic on the island's north coast.",
        photo: img(PHOTOS.nature[7]),
        lat: 55.2718,
        lng: 14.7589,
      },
      {
        name: "Østerlars Round Church",
        description:
          "The largest and most striking of Bornholm's whitewashed round churches, built around 1150 to double as a fortress and refuge.",
        photo: img(PHOTOS.misc[2]),
        lat: 55.1602,
        lng: 14.9402,
      },
      {
        name: "Dueodde Beach",
        description:
          "A vast sweep of fine white sand and dunes at the island's southern tip, regularly named among Denmark's finest beaches.",
        photo: img(PHOTOS.coast[1]),
        lat: 54.9959,
        lng: 15.0775,
      },
      {
        name: "Gudhjem Smokehouse",
        description:
          "A classic island smokehouse where golden Baltic herring is cured the traditional way, best enjoyed as the local 'Sun over Gudhjem' dish.",
        photo: img(PHOTOS.coast[0]),
        lat: 55.2128,
        lng: 14.9745,
      },
    ],
    localTips: [
      "Bring or rent a bike — Bornholm's well-marked cycle paths are the best way to circle the island.",
      "Book the ferry or combined bus-ferry tickets early in summer, as they sell out.",
      "Try 'Sol over Gudhjem', the island's famous open sandwich of smoked herring and egg yolk.",
    ],
  },
  {
    id: "billund",
    slug: "billund",
    name: "Billund",
    region: "Southern Denmark",
    shortDesc:
      "The birthplace of the LEGO brick and Denmark's ultimate family playground of theme parks and hands-on creativity.",
    longDesc:
      "Billund is where childhood imagination becomes a destination. Ride, build and explore at LEGOLAND, the original LEGO theme park, then dive into the architectural wonderland of LEGO House, where millions of bricks invite hands-on play for all ages. Compact and famously family-friendly, the town makes an easy base for a Jutland adventure packed with smiles.",
    heroImage: img(PHOTOS.misc[3], 1600),
    gallery: [
      img(PHOTOS.city[3]),
      img(PHOTOS.misc[5]),
      img(PHOTOS.city[4]),
    ],
    lat: 55.7308,
    lng: 9.1153,
    featured: false,
    attractions: [
      {
        name: "LEGOLAND Billund",
        description:
          "The original LEGO theme park, packed with rides, brick-built Miniland landscapes and attractions for families of every age.",
        photo: img(PHOTOS.misc[5]),
        lat: 55.7353,
        lng: 9.1268,
      },
      {
        name: "LEGO House",
        description:
          "A striking 'home of the brick' designed like stacked LEGO pieces, filled with hands-on building zones and playful exhibitions.",
        photo: img(PHOTOS.city[3]),
        lat: 55.7351,
        lng: 9.1191,
      },
      {
        name: "Lalandia Billund",
        description:
          "A vast tropical waterpark and aquadome offering year-round indoor swimming, slides and family entertainment beside the theme parks.",
        photo: img(PHOTOS.misc[3]),
        lat: 55.7240,
        lng: 9.1086,
      },
    ],
    localTips: [
      "Buy LEGOLAND tickets online in advance for cheaper entry and to skip the queue.",
      "LEGO House's ground-floor public square and rooftop terraces are free to visit.",
      "Stay overnight nearby to enjoy a second, quieter day at the parks.",
    ],
  },
  {
    id: "roskilde",
    slug: "roskilde",
    name: "Roskilde",
    region: "Zealand",
    shortDesc:
      "An ancient royal seat on Zealand pairing a UNESCO cathedral with one of the world's finest Viking ship collections.",
    longDesc:
      "Roskilde wears its thousand-year history proudly. Marvel at the towering Roskilde Cathedral, a UNESCO World Heritage Site and the burial place of Danish monarchs since the Middle Ages. Down by the fjord, the Viking Ship Museum displays five original vessels and lets visitors sail reconstructed longships. In summer, the legendary Roskilde Festival transforms the city into one of Europe's biggest music gatherings.",
    heroImage: img(PHOTOS.city[6], 1600),
    gallery: [
      img(PHOTOS.coast[3]),
      img(PHOTOS.city[4]),
      img(PHOTOS.misc[2]),
    ],
    lat: 55.6415,
    lng: 12.0803,
    featured: false,
    attractions: [
      {
        name: "Roskilde Cathedral",
        description:
          "A UNESCO-listed brick Gothic cathedral that has been the royal mausoleum of Danish kings and queens for over six centuries.",
        photo: img(PHOTOS.city[4]),
        lat: 55.6427,
        lng: 12.0805,
      },
      {
        name: "Viking Ship Museum",
        description:
          "Home to five original 11th-century Viking ships, where you can also board reconstructed longships and sail the fjord.",
        photo: img(PHOTOS.coast[3]),
        lat: 55.6498,
        lng: 12.0838,
      },
      {
        name: "Roskilde Festival Grounds",
        description:
          "The sprawling open fields just outside town that host one of Northern Europe's largest music festivals each summer.",
        photo: img(PHOTOS.misc[2]),
        lat: 55.6188,
        lng: 12.0648,
      },
    ],
    localTips: [
      "Roskilde is a 25-minute train ride from Copenhagen, easy as a day trip.",
      "Combine the cathedral and Viking Ship Museum — they're a short walk apart.",
      "If visiting during the festival, book accommodation months ahead.",
    ],
  },
  {
    id: "elsinore",
    slug: "elsinore",
    name: "Elsinore",
    region: "Capital Region",
    shortDesc:
      "The Øresund coast town of Shakespeare's Hamlet, where a UNESCO Renaissance castle guards the narrows to Sweden.",
    longDesc:
      "Known to the world as the setting of Hamlet, Elsinore (Helsingør) clusters around the mighty Kronborg Castle, a UNESCO World Heritage fortress that has commanded the narrowest point of the Øresund strait for 600 years. Below it, the award-winning M/S Maritime Museum is carved underground around a dry dock, while the old town's cobbled lanes lead to the vibrant Culture Yard on the harbour. On a clear day Sweden is just a short ferry ride across the water.",
    heroImage: img(PHOTOS.city[2], 1600),
    gallery: [
      img(PHOTOS.coast[3]),
      img(PHOTOS.city[5]),
      img(PHOTOS.misc[2]),
    ],
    lat: 56.0360,
    lng: 12.6136,
    featured: false,
    attractions: [
      {
        name: "Kronborg Castle",
        description:
          "The magnificent Renaissance fortress immortalised as Hamlet's Elsinore, a UNESCO World Heritage Site guarding the Øresund strait.",
        photo: img(PHOTOS.city[2]),
        lat: 56.0388,
        lng: 12.6219,
      },
      {
        name: "M/S Maritime Museum of Denmark",
        description:
          "A bold subterranean museum wrapped around a former dry dock, telling Denmark's seafaring story through striking modern architecture.",
        photo: img(PHOTOS.misc[2]),
        lat: 56.0376,
        lng: 12.6201,
      },
      {
        name: "Culture Yard (Kulturværftet)",
        description:
          "A revitalised shipyard on the harbour now housing a library, theatre and waterfront café with views toward Sweden.",
        photo: img(PHOTOS.coast[3]),
        lat: 56.0359,
        lng: 12.6185,
      },
      {
        name: "Elsinore Old Town",
        description:
          "A walkable historic quarter of cobbled streets, half-timbered merchant houses and the medieval St. Olaf's Cathedral.",
        photo: img(PHOTOS.city[5]),
        lat: 56.0342,
        lng: 12.6118,
      },
    ],
    localTips: [
      "Elsinore is a 45-minute direct train from Copenhagen, perfect for a day trip.",
      "Hop on the 20-minute ferry to Helsingborg in Sweden for lunch across the strait.",
      "Catch a summer open-air Hamlet performance in Kronborg's courtyard if dates align.",
    ],
  },
  {
    id: "ribe",
    slug: "ribe",
    name: "Ribe",
    region: "Southern Denmark",
    shortDesc:
      "Denmark's oldest town, a perfectly preserved medieval jewel of crooked lanes, storks' nests and Viking heritage.",
    longDesc:
      "Founded in the early 700s, Ribe is the oldest town in Denmark and one of the best-preserved medieval centres in Scandinavia. Cobbled streets wind between leaning half-timbered houses to the towering Ribe Cathedral, whose climbable tower surveys the surrounding marshes. In spring, white storks return to nest on the rooftops, while the open-air Ribe VikingeCenter and the evening rounds of the lantern-carrying night watchman bring the town's deep history vividly to life.",
    heroImage: img(PHOTOS.city[3], 1600),
    gallery: [
      img(PHOTOS.city[5]),
      img(PHOTOS.misc[2]),
      img(PHOTOS.nature[5]),
    ],
    lat: 55.3300,
    lng: 8.7600,
    featured: false,
    attractions: [
      {
        name: "Ribe Cathedral",
        description:
          "A monumental Romanesque-Gothic cathedral whose 'Citizens' Tower' rewards the climb with sweeping views over town and marsh.",
        photo: img(PHOTOS.city[3]),
        lat: 55.3289,
        lng: 8.7619,
      },
      {
        name: "Ribe VikingeCenter",
        description:
          "A lively open-air museum where costumed staff recreate a working Viking-age town, complete with crafts, market and warriors.",
        photo: img(PHOTOS.misc[6]),
        lat: 55.3185,
        lng: 8.7681,
      },
      {
        name: "Old Town & Storks' Nests",
        description:
          "A web of cobbled medieval lanes and crooked half-timbered houses crowned each spring by returning white storks on the rooftops.",
        photo: img(PHOTOS.city[5]),
        lat: 55.3308,
        lng: 8.7642,
      },
      {
        name: "Night Watchman Tour",
        description:
          "A free evening walk following the lantern-lit night watchman as he sings the old songs and recounts the town's history.",
        photo: img(PHOTOS.misc[2]),
        lat: 55.3294,
        lng: 8.7591,
      },
    ],
    localTips: [
      "Join the free night watchman tour from the main square on summer evenings.",
      "Visit in spring to see the white storks nesting on the old rooftops.",
      "Climb the cathedral tower for the best panorama over town and the Wadden Sea marshes.",
    ],
  },
  {
    id: "silkeborg",
    slug: "silkeborg",
    name: "Silkeborg",
    region: "Central Denmark",
    shortDesc:
      "The lakeside gateway to Denmark's Lake District, home to its highest hills, a famed bog body and a heritage paddle-steamer.",
    longDesc:
      "Cradled among forested lakes and rolling moraine hills, Silkeborg is the heart of the Danish Lake District. Cruise the waterways aboard Hjejlen, the world's oldest operating coal-fired paddle steamer, to the foot of Himmelbjerget, one of Denmark's highest 'mountains'. The town's Museum Jorn celebrates native abstract artist Asger Jorn, while the Museum Silkeborg holds the astonishingly preserved Tollund Man, a 2,400-year-old bog body with his serene face still intact.",
    heroImage: img(PHOTOS.nature[1], 1600),
    gallery: [
      img(PHOTOS.nature[0]),
      img(PHOTOS.nature[6]),
      img(PHOTOS.misc[4]),
    ],
    lat: 56.1697,
    lng: 9.5451,
    featured: false,
    attractions: [
      {
        name: "Himmelbjerget",
        description:
          "One of Denmark's highest points, a forested hill rising above the lakes with a 19th-century tower and panoramic viewpoints.",
        photo: img(PHOTOS.nature[6]),
        lat: 56.0903,
        lng: 9.6111,
      },
      {
        name: "Museum Jorn",
        description:
          "An art museum devoted to Silkeborg-born Asger Jorn and the CoBrA movement, set beside the river on the edge of town.",
        photo: img(PHOTOS.misc[4]),
        lat: 56.1633,
        lng: 9.5392,
      },
      {
        name: "The Tollund Man",
        description:
          "A remarkably preserved Iron Age bog body displayed at Museum Silkeborg, his peaceful expression intact after 2,400 years.",
        photo: img(PHOTOS.misc[2]),
        lat: 56.1689,
        lng: 9.5510,
      },
      {
        name: "Paddle Steamer Hjejlen",
        description:
          "The world's oldest coal-fired paddle steamer still in service, gliding across the lakes to Himmelbjerget since 1861.",
        photo: img(PHOTOS.nature[1]),
        lat: 56.1675,
        lng: 9.5478,
      },
    ],
    localTips: [
      "Sail the Hjejlen paddle steamer to Himmelbjerget for the classic Lake District experience.",
      "Rent a canoe to explore the Gudenå river and connected lakes at your own pace.",
      "Don't miss the Tollund Man — one of the world's best-preserved bog bodies.",
    ],
  },
  {
    id: "mons-klint",
    slug: "mons-klint",
    name: "Møns Klint",
    region: "Zealand",
    shortDesc:
      "Dazzling white chalk cliffs plunging into turquoise sea, a fossil-rich coast and one of Europe's first Dark Sky Parks.",
    longDesc:
      "On the eastern edge of the island of Møn, brilliant white chalk cliffs soar up to 120 metres straight from the turquoise Baltic, the most dramatic coastline in Denmark. Descend the long wooden staircase to hunt for 70-million-year-old fossils on the shore, learn the geology at the cliff-top GeoCenter Møns Klint, and after dark gaze up at some of the country's clearest skies in this certified Dark Sky Park. Nearby, the romantic Liselund park adds a fairytale flourish of thatched follies and lakes.",
    heroImage: img(PHOTOS.nature[7], 1600),
    gallery: [
      img(PHOTOS.coast[1]),
      img(PHOTOS.nature[2]),
      img(PHOTOS.coast[0]),
    ],
    lat: 54.9697,
    lng: 12.5500,
    featured: false,
    attractions: [
      {
        name: "The Chalk Cliffs",
        description:
          "Sheer white cliffs rising 120 metres above the Baltic, reached by a long wooden staircase down to a fossil-strewn beach.",
        photo: img(PHOTOS.nature[7]),
        lat: 54.9711,
        lng: 12.5572,
      },
      {
        name: "GeoCenter Møns Klint",
        description:
          "An interactive geology museum on the cliff top explaining 70 million years of chalk, fossils and Ice Age landscape.",
        photo: img(PHOTOS.misc[4]),
        lat: 54.9692,
        lng: 12.5419,
      },
      {
        name: "Møn Dark Sky Park",
        description:
          "One of the first International Dark Sky Parks in Northern Europe, prized for star-filled skies free of light pollution.",
        photo: img(PHOTOS.nature[3]),
        lat: 54.9624,
        lng: 12.5483,
      },
      {
        name: "Liselund Park",
        description:
          "A romantic English-style landscape garden of lakes, follies and a thatched château, set in beech woods above the cliffs.",
        photo: img(PHOTOS.nature[2]),
        lat: 54.9758,
        lng: 12.5391,
      },
    ],
    localTips: [
      "Wear sturdy shoes — the cliff-top trails and beach staircase are steep and uneven.",
      "Stay after dark in the Dark Sky Park for spectacular stargazing on clear nights.",
      "Hunt for fossils on the beach below, but never climb on the unstable cliff face.",
    ],
  },
  {
    id: "fano",
    slug: "fano",
    name: "Fanø",
    region: "Southern Denmark",
    shortDesc:
      "A Wadden Sea island of endless beaches, thatched skipper houses, traditional costume and the world's biggest kite festival.",
    longDesc:
      "A short ferry hop from Esbjerg, Fanø is a windswept North Sea island ringed by some of the broadest beaches in Europe — so vast that cars and land-sailors share the firm sand. The old villages of Nordby and Sønderho preserve a rich seafaring heritage in their thatched skipper houses and distinctive folk costumes. Part of the UNESCO Wadden Sea, the island is a paradise for seal-spotting safaris, oyster foraging and the kites that fill the sky each summer at the famous international kite festival.",
    heroImage: img(PHOTOS.coast[1], 1600),
    gallery: [
      img(PHOTOS.coast[2]),
      img(PHOTOS.nature[3]),
      img(PHOTOS.coast[0]),
    ],
    lat: 55.4333,
    lng: 8.4000,
    featured: false,
    attractions: [
      {
        name: "Fanø Beach",
        description:
          "A famously wide expanse of firm white sand stretching for kilometres, big enough for land-sailing, kite-flying and beach driving.",
        photo: img(PHOTOS.coast[2]),
        lat: 55.4289,
        lng: 8.3812,
      },
      {
        name: "Sønderho Village",
        description:
          "A protected village of thatched skipper houses, named Denmark's most beautiful, where folk costume and traditions still endure.",
        photo: img(PHOTOS.coast[0]),
        lat: 55.3631,
        lng: 8.4239,
      },
      {
        name: "Wadden Sea Seal Safari",
        description:
          "Guided low-tide walks and boat trips across the UNESCO Wadden Sea to observe harbour seals on the offshore sandbanks.",
        photo: img(PHOTOS.coast[1]),
        lat: 55.4401,
        lng: 8.3923,
      },
    ],
    localTips: [
      "The ferry from Esbjerg takes just 12 minutes and runs frequently all day.",
      "Check tide times before walking the flats or joining a Wadden Sea seal safari.",
      "Visit in June for the spectacular international kite festival on the beach.",
    ],
  },
  {
    id: "fredericia",
    slug: "fredericia",
    name: "Fredericia",
    region: "Southern Denmark",
    shortDesc:
      "A historic star-shaped fortress town on the Little Belt, ringed by green ramparts and famed for its family park.",
    longDesc:
      "Founded in 1650 as a royal fortress, Fredericia is laid out behind some of the best-preserved star-shaped earthen ramparts in Northern Europe, now grassy walking paths encircling the old town. Strategically set where the Little Belt narrows, the town looks across to the great suspension bridge linking Jutland and Funen. Families flock to the sprawling Madsby Park, while history buffs trace the dramatic 1849 battle that made the fortress legendary, marked by the famous Landsoldaten foot-soldier statue.",
    heroImage: img(PHOTOS.city[4], 1600),
    gallery: [
      img(PHOTOS.nature[2]),
      img(PHOTOS.coast[3]),
      img(PHOTOS.city[6]),
    ],
    lat: 55.5657,
    lng: 9.7530,
    featured: false,
    attractions: [
      {
        name: "The Ramparts (Voldene)",
        description:
          "Imposing 17th-century star-shaped earthworks encircling the old town, now a leafy walking and cycling route with bastion views.",
        photo: img(PHOTOS.nature[2]),
        lat: 55.5689,
        lng: 9.7572,
      },
      {
        name: "Little Belt Bridges",
        description:
          "The historic and modern suspension bridges spanning the Little Belt, best admired from the shoreline or a guided porpoise-watching trip.",
        photo: img(PHOTOS.coast[3]),
        lat: 55.5567,
        lng: 9.7081,
      },
      {
        name: "Madsby Legepark",
        description:
          "A vast free family park with playgrounds, mini-train, animals and activity zones, one of Denmark's most popular outdoor attractions.",
        photo: img(PHOTOS.misc[5]),
        lat: 55.5604,
        lng: 9.7448,
      },
    ],
    localTips: [
      "Walk or cycle the full circuit of the ramparts for the best sense of the fortress layout.",
      "Madsby Legepark is free to enter and ideal for a relaxed family afternoon.",
      "The Little Belt is one of the world's densest porpoise habitats — look for boat tours.",
    ],
  },
  {
    id: "vejle",
    slug: "vejle",
    name: "Vejle",
    region: "Southern Denmark",
    shortDesc:
      "A fjord-side town of forested hills and bold architecture, gateway to the UNESCO Jelling Viking rune stones.",
    longDesc:
      "Set where a deep fjord cuts into steep, forested hills, Vejle blends nature and striking modern design. The waterfront is anchored by Fjordenhus, a sculptural building rising straight from the harbour by artist Olafur Eliasson, and the wave-shaped Bølgen apartments. Above town, the Munkebjerg woods offer trails and viewpoints, while a short drive north lies Jelling, where two towering rune stones and royal burial mounds — the UNESCO-listed 'birth certificate of Denmark' — mark the nation's conversion to Christianity over a thousand years ago.",
    heroImage: img(PHOTOS.coast[3], 1600),
    gallery: [
      img(PHOTOS.nature[6]),
      img(PHOTOS.city[6]),
      img(PHOTOS.nature[2]),
    ],
    lat: 55.7090,
    lng: 9.5360,
    featured: false,
    attractions: [
      {
        name: "Jelling Rune Stones",
        description:
          "Two monumental 10th-century rune stones and royal mounds, a UNESCO World Heritage Site known as Denmark's 'birth certificate'.",
        photo: img(PHOTOS.misc[2]),
        lat: 55.7561,
        lng: 9.4192,
      },
      {
        name: "Fjordenhus",
        description:
          "A sculptural Olafur Eliasson building rising directly from Vejle harbour, blending art, architecture and the fjord water around it.",
        photo: img(PHOTOS.coast[3]),
        lat: 55.7068,
        lng: 9.5419,
      },
      {
        name: "Munkebjerg Forest",
        description:
          "Steep beech woodland above the fjord laced with hiking and mountain-bike trails leading to sweeping water views.",
        photo: img(PHOTOS.nature[6]),
        lat: 55.6970,
        lng: 9.5871,
      },
    ],
    localTips: [
      "Jelling is a 20-minute trip from Vejle and free to explore, including the visitor centre.",
      "Walk the Munkebjerg trails for the finest views over Vejle Fjord.",
      "Fjordenhus is best seen on a guided tour — book ahead for interior access.",
    ],
  },
  {
    id: "kolding",
    slug: "kolding",
    name: "Kolding",
    region: "Southern Denmark",
    shortDesc:
      "A design-forward town crowned by a medieval royal castle, with a leading design museum and lush themed gardens.",
    longDesc:
      "Rising above its namesake fjord, Kolding centres on Koldinghus, a striking medieval royal castle blending ancient stone with bold modern restoration into a museum and viewpoint. The town has reinvented itself as a hub of Danish design, anchored by the colourful Trapholt museum with its collection of modern furniture and applied arts. For a quieter afternoon, the historic Geografisk Have lays out gardens of plants gathered from across the world's climate zones.",
    heroImage: img(PHOTOS.city[6], 1600),
    gallery: [
      img(PHOTOS.city[2]),
      img(PHOTOS.nature[5]),
      img(PHOTOS.misc[4]),
    ],
    lat: 55.4904,
    lng: 9.4722,
    featured: false,
    attractions: [
      {
        name: "Koldinghus",
        description:
          "A commanding medieval royal castle, sensitively restored to fuse historic ruins with modern design as a museum and lookout.",
        photo: img(PHOTOS.city[2]),
        lat: 55.4923,
        lng: 9.4738,
      },
      {
        name: "Trapholt",
        description:
          "A leading museum of modern art, craft and Danish furniture design, set in sculpture gardens overlooking Kolding Fjord.",
        photo: img(PHOTOS.misc[4]),
        lat: 55.4847,
        lng: 9.5101,
      },
      {
        name: "Geografisk Have",
        description:
          "A botanical garden organised by world geography, with plants from across the globe arranged in distinct climate-zone landscapes.",
        photo: img(PHOTOS.nature[5]),
        lat: 55.4831,
        lng: 9.4655,
      },
    ],
    localTips: [
      "Climb the Koldinghus tower for panoramic views across the town and fjord.",
      "Trapholt is a must for fans of Danish design — allow a couple of hours.",
      "Geografisk Have is loveliest in late spring when the themed gardens are in bloom.",
    ],
  },
];
