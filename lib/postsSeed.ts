import { articles, type Article } from "./articles";

// Local news: one post per item from the November 2026 "What's New Locally" update.
// Facts come from Tony's current website; the "why it matters" lines are general commentary. Tony to review before launch.
const D = "November 2026";
const closing = "Timelines are targets as announced and can change. If you are thinking about buying or selling nearby, message Tony for current numbers.";
const L = (slug: string, city: string, title: string, excerpt: string, image: string, body: string[]): Article => ({ slug, city, title, excerpt, image, read: "2 min read", kind: "local", date: D, body: [...body, closing] });

export const seedLocal: Article[] = [
  L("weston-plex-at-vista-park-breaks-ground", "Weston", "The PLEX at Vista Park breaks ground in Weston", "A 45,000-sq-ft recreation center with indoor courts, a gym and a walking track, plus seven covered pickleball courts at Weston Regional Park.", "/site/hero-weston-exterior.jpg", [
    "The PLEX at Vista Park broke ground on October 12. The planned recreation center is about 45,000 square feet and will include indoor courts, a gym and a walking track. Construction started in November, with opening targeted for May 2028.",
    "Weston is also adding seven covered pickleball courts at Weston Regional Park, another sign of how much the city is investing in sports and everyday recreation.",
    "Why it matters: new parks and recreation centers are a big part of why families choose Weston. Amenities like these tend to be a plus for people comparing neighborhoods, though effects on individual home values vary.",
  ]),
  L("aman-unveils-atma-miami-brickell", "Miami", "Aman unveils ATMA Miami, a 1,049-foot Brickell tower", "A hotel, residences and a 120,000-sq-ft spa at 1111 Brickell Bay Drive, set for 2031.", "/site/cipriani-residences-miami-1-1.jpg", [
    "Aman has unveiled ATMA Miami, a 1,049-foot tower planned for 1111 Brickell Bay Drive. The project will combine a hotel, residences and a 120,000-square-foot spa, and is set for 2031.",
    "It adds to the growing list of branded and hospitality-led towers coming to Miami, a category that continues to draw buyers from around the world.",
    "Why it matters: projects like this are launched years before they open. If you are considering pre-construction, read the contract, the deposit schedule and the completion terms carefully, and see our guide on buying pre-construction in Miami.",
  ]),
  L("faena-breaks-ground-miami-river-towers", "Miami", "Faena breaks ground on twin 68-story Miami River towers", "Construction began November 17 on the two towers along the Miami River.", "/site/cipriani-residences-miami-2-1.jpg", [
    "Faena broke ground on November 17 on twin 68-story towers along the Miami River.",
    "Groundbreaking is a milestone: it means financing and permits are far enough along for construction to begin, which is one of the things buyers look for when comparing pre-construction projects.",
    "Why it matters: the Miami River corridor continues to attract major new towers. If you want to compare projects or ask about availability, Tony can walk you through your options.",
  ]),
  L("nora-hotel-opens-west-palm-beach", "West Palm Beach", "The Nora Hotel opens in West Palm Beach's Nora District", "The hotel opened October 19, with the Pastis brasserie on the ground floor.", "/site/hero-boardwalk.jpg", [
    "The Nora Hotel opened on October 19 in West Palm Beach's Nora District, with the Pastis brasserie on the ground floor.",
    "New hotels and restaurants help establish a district as a place to live, not just to visit.",
    "Why it matters: if you are looking at Palm Beach County, new dining and hospitality openings are one signal of which downtown areas are growing.",
  ]),
  L("alta-new-river-fort-lauderdale-construction-loan", "Fort Lauderdale", "Alta New River secures a $140.2M loan for a 400-unit Fort Lauderdale tower", "A 35-story rental tower at 100 SW 6th St, with delivery planned for late 2028.", "/site/hero-bay-view.jpg", [
    "Alta New River secured a $140.2 million construction loan on November 2. The project is a 35-story, 400-unit rental tower at 100 SW 6th St in Fort Lauderdale. It was set to break ground in November, with delivery in late 2028.",
    "A construction loan of this size shows lender confidence in downtown Fort Lauderdale. Because the tower is rental, it adds housing supply for people who are not ready to buy.",
    "Why it matters: more rental options downtown can be good news for renters. Investors watching Fort Lauderdale will keep an eye on how new supply affects rents.",
  ]),
  L("wedge-preserve-park-parkland", "Parkland", "Wedge Preserve Park, a new 36-acre park, is nearly ready in Parkland", "The park at Hillsboro Blvd and Nob Hill Rd is on track to finish this fall.", "/site/hero-weston-exterior.jpg", [
    "Wedge Preserve Park is a new 36-acre park at Hillsboro Blvd and Nob Hill Rd in Parkland. It is on track to finish this fall.",
    "Parkland is known for its green space and quiet streets, and a new preserve park adds to that.",
    "Why it matters: access to parks and open space is a common reason families look at Parkland.",
  ]),
  L("the-wellington-equestrian-club-community", "Wellington", "The Wellington opens sales with estate homes from $11M", "A new 253-unit equestrian club community in Palm Beach County opened sales in September.", "/site/hero-boardwalk.jpg", [
    "The Wellington is a new 253-unit equestrian club community that opened sales in September, with estate homes starting at $11 million.",
    "Wellington is known for its horse culture, and this launch targets buyers at the very top of the market.",
    "Why it matters: it shows continued demand for high-end, lifestyle-driven communities in Palm Beach County.",
  ]),
  L("madame-smash-delray-beach", "Delray Beach", "Madame Smash is set to open a wagyu smashburger spot on Atlantic Ave", "A new restaurant is planned for 123 E Atlantic Ave this fall.", "/site/hero-bay-view.jpg", [
    "Madame Smash is set to open a wagyu smashburger restaurant at 123 E Atlantic Ave in Delray Beach this fall.",
    "Atlantic Avenue is the center of Delray Beach's dining and nightlife, and new openings keep it busy.",
    "Why it matters: a lively main street is a big part of what draws people to live in or near downtown Delray Beach.",
  ]),
  L("boca-paddle-opens-north-park-boca-raton", "Boca Raton", "Boca Paddle opens at North Park with 25 pickleball and padel courts", "The 100,000-sq-ft facility opened November 18 and is the largest of its kind in Florida.", "/site/hero-weston-exterior.jpg", [
    "Boca Paddle opened on November 18 at North Park in Boca Raton. The 100,000-square-foot facility has 25 pickleball and padel courts and is described as the largest of its kind in Florida.",
    "Racquet sports are one of the fastest-growing amenities in South Florida, and new facilities like this show it.",
    "Why it matters: active-lifestyle amenities are a draw for buyers moving to Boca Raton.",
  ]),
];

export const seedGuides: Article[] = articles.map((a) => ({ ...a, kind: "guide" as const }));
