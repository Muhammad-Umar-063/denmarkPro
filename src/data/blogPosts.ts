/**
 * VisitDenmark Pro — DEMO seed data: travel-inspiration blog posts.
 *
 * Read through the getters in /src/lib/data.ts. For this demo, `id` always
 * equals `slug`. Images come from the centralized helper in /src/lib/images.ts.
 */

import type { BlogPost } from "@/data/types";
import { img, PHOTOS } from "@/lib/images";

export const blogPosts: BlogPost[] = [
  {
    id: "copenhagen-in-48-hours",
    slug: "copenhagen-in-48-hours",
    title: "10 Things to Do in Copenhagen in 48 Hours",
    excerpt:
      "Two days is all you need to fall for the Danish capital. Here is how to pack Nyhavn, design icons, smorrebrod and a sunset harbour swim into one unforgettable weekend.",
    coverImage: img(PHOTOS.city[0]),
    author: "Sofie Lindqvist",
    publishedAt: "2026-05-18",
    tag: "City Guide",
    readMinutes: 7,
    body:
      "Copenhagen rewards travellers who move slowly, and the beauty of a 48-hour visit is that you can see the very best of it on foot and by bike. Start where every postcard does: the candy-coloured townhouses of Nyhavn, where 17th-century merchant homes lean over a canal once frequented by Hans Christian Andersen himself. Grab a coffee, watch the wooden boats bob, and let the city set its unhurried pace before you head off.\n\nDay one belongs to the classics. Wander the cobbled lanes of the Latin Quarter, climb the Round Tower for a rooftop panorama, and lose an hour inside the design temples of Stroget. When hunger strikes, do as the Danes do and order smorrebrod, the open-faced rye sandwiches piled with pickled herring, new potatoes or roast beef and remoulade. Reward yourself afterwards with a stroll through the Tivoli Gardens, the 1843 pleasure park that inspired Walt Disney and still glows with thousands of fairy lights after dark.\n\nDay two is for the neighbourhoods. Cross the harbour to Christianshavn and the free-spirited streets beyond, then cycle along the waterfront to the modern district of Refshaleoen, where a former shipyard now hums with street-food halls and galleries. If the sun is out, join the locals for a bracing dip at one of the harbour baths, the clearest sign of just how clean this city has made its inner waters.\n\nWhat lingers about Copenhagen is the mood the Danes call hygge, an untranslatable warmth found in candlelit cafes and long, easy conversations. Two days will not exhaust the city, but they will leave you planning your return before your flight has even left the runway.",
  },
  {
    id: "new-nordic-cuisine-foodie-guide",
    slug: "new-nordic-cuisine-foodie-guide",
    title: "A Foodie's Guide to New Nordic Cuisine",
    excerpt:
      "From foraged sea buckthorn to fermented everything, New Nordic cooking redefined fine dining. We trace the movement from Noma's kitchen to the bakery on your corner.",
    coverImage: img(PHOTOS.food[0]),
    author: "Mikkel Sorensen",
    publishedAt: "2026-04-29",
    tag: "Food & Drink",
    readMinutes: 8,
    body:
      "Few culinary movements have reshaped the way the world eats quite like New Nordic cuisine. It began in 2004 with a manifesto: a pledge by a group of Scandinavian chefs to cook with purity, season and ethics, championing the ingredients of their own latitude rather than importing the flavours of southern Europe. Within a few short years, Copenhagen had transformed from a culinary footnote into one of the most exciting dining cities on earth.\n\nAt the heart of it all sits Noma, the restaurant that repeatedly topped the world's best lists and taught a generation of chefs to look at a Danish forest as a pantry. Foraging became gospel. Suddenly menus sang of sea buckthorn, wood sorrel, ramson and birch sap, ingredients that grew wild within a bicycle ride of the kitchen. Fermentation became the quiet engine of the whole movement, with cellars of misos, garums and lacto-fermented vegetables coaxing astonishing depth from the humblest produce.\n\nWhat makes the cuisine so rewarding to chase as a traveller is how far it has spread beyond the tasting-menu temples. You will taste its DNA in a neighbourhood bakery's dark, sour rye loaf, in a wine bar pouring low-intervention bottles, and in the smorrebrod counters that now treat a slice of rye like a serious canvas. The philosophy of seasonality and respect for the raw ingredient has trickled down into everyday Danish eating.\n\nTo eat your way through it properly, balance the grand and the everyday. Book one ambitious tasting menu to understand the heights of the craft, then spend your other meals at the markets of Torvehallerne, the harbourside street-food halls, and the bakeries where queues form before sunrise. The genius of New Nordic cuisine is that it never asked you to choose between simplicity and wonder. It proved they were the same thing.",
  },
  {
    id: "island-hopping-bornholm",
    slug: "island-hopping-bornholm",
    title: "Island Hopping: Why Bornholm Belongs on Your List",
    excerpt:
      "Adrift in the Baltic and bathed in more sunshine than anywhere else in Denmark, Bornholm is the island that smoked-fish dreams and clifftop bike rides are made of.",
    coverImage: img(PHOTOS.coast[0]),
    author: "Anna Vestergaard",
    publishedAt: "2026-05-06",
    tag: "Islands",
    readMinutes: 6,
    body:
      "Out in the Baltic Sea, closer to Sweden and the German coast than to mainland Denmark, lies an island that many visitors miss entirely, and that locals are quietly happy to keep that way. Bornholm is small enough to circle by bicycle in a long weekend, yet it holds more variety than islands many times its size: powder-white beaches in the south, dramatic granite cliffs in the north, and a rolling green interior stitched together by quiet cycle paths.\n\nIslanders call it the sunshine island, and the statistics back them up: Bornholm reliably records more hours of sun than anywhere else in the country. That light has long drawn artists, and you will find their studios and glassblowing workshops scattered through villages like Gudhjem and Svaneke, the latter regularly crowned Denmark's prettiest town. Pause at a smokehouse for the island's signature dish, golden smoked herring served on rye with a raw egg yolk and chives, a meal so iconic it has its own name: Sun over Gudhjem.\n\nBeyond the food, the island wears its thousand years of history lightly. Four medieval round churches, fortress-like and whitewashed, still stand guard over the fields, while the ruins of Hammershus, the largest castle ruin in northern Europe, brood over the rugged northern coast. Hike the cliffs at sunset and you understand instantly why this windswept outpost has been fought over for centuries.\n\nGetting here is half the adventure, whether you sail across on the fast ferry or take the train-and-boat route through Sweden. Once you arrive, rent a bike, slow your watch to island time, and let Bornholm reveal itself one cove, smokehouse and clifftop view at a time. It is, quite simply, the most rewarding detour in Denmark.",
  },
];
