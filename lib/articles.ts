export type Article = { slug: string; title: string; excerpt: string; image: string; read: string; body: string[]; kind?: "guide" | "local"; city?: string; date?: string; published?: boolean };
// General guidance written for this site. Not legal, tax or financial advice. Tony should review before launch.
export const articles: Article[] = [
  { slug: "buying-pre-construction-in-miami", title: "Buying pre-construction in Miami: what to know first", excerpt: "How deposits, timelines and contracts work, and the questions worth asking before you reserve a unit.", image: "/site/hero-bay-view.jpg", read: "4 min read", body: [
    "Pre-construction means you buy a residence before the building is finished, often before construction starts. You lock in a price and a unit today and close when the building is complete.",
    "Deposits are usually paid in stages, for example at signing and at set points during construction. The schedule is in the purchase contract, so review it carefully and compare it across projects.",
    "Completion dates are targets, not guarantees. Ask what the contract says about delays, what happens if the developer changes plans, and when and how you can inspect your unit before closing.",
    "Read the budget and the association documents. Monthly fees, reserves and any special assessments affect the real cost of ownership long after you close.",
    "Work with an advisor who will explain the contract in plain language and who is not afraid to say when a project, a price or a payment schedule does not fit you. Talk to an attorney before signing.",
  ]},
  { slug: "buying-florida-property-as-an-international-buyer", title: "Buying Florida property as an international buyer", excerpt: "The basics for buyers living outside the United States: financing, closing, ownership and taxes.", image: "/site/hero-boardwalk.jpg", read: "5 min read", body: [
    "Foreign nationals can buy real estate in Florida. There is no citizenship or residency requirement to purchase a home or condo.",
    "Many international buyers pay cash. Those who finance usually work with lenders that offer foreign-national programs, which typically ask for a larger down payment and more documentation than a standard loan.",
    "You do not need to be in Miami to close. Many transactions are completed remotely with a power of attorney, video tours and electronic signing, but arrangements differ, so ask your attorney and title company early.",
    "Budget for closing costs, title insurance, association fees and property taxes, and ask about how you will hold title (personally or through an entity) with a qualified attorney or tax adviser.",
    "Selling later has its own rules for foreign sellers, including withholding at closing. Plan for these before you buy, with professional tax advice.",
  ]},
  { slug: "how-to-price-your-south-florida-home", title: "How to price your South Florida home to sell", excerpt: "Why the right first price matters, and how comparable sales and condition set it.", image: "/site/hero-weston-exterior.jpg", read: "3 min read", body: [
    "Homes get the most attention in their first weeks on the market. A price that matches the market draws strong early interest, while an optimistic price often leads to a stale listing and later price cuts.",
    "A good valuation starts with recent comparable sales close to your property: similar size, layout, age, views and condition. Active listings show your competition. Pending sales show what buyers are paying now.",
    "Condition and presentation move the number. Fresh paint, a new roof, updated kitchens and baths, and professional photography can change how buyers value a home.",
    "Your timeline matters too. If you need to sell quickly, the strategy differs from a patient sale. Tell your advisor your goals and constraints up front.",
    "You can request a free valuation from Tony with no obligation to list.",
  ]},
  { slug: "understanding-condo-fees-reserves-and-insurance-in-florida", title: "Understanding condo fees, reserves and insurance in Florida", excerpt: "What sits behind the monthly fee, and the documents worth reading before you buy a condo.", image: "/site/cipriani-residences-miami-1-1.jpg", read: "4 min read", body: [
    "A condo's monthly fee pays for the building's shared costs: insurance, maintenance, staff, amenities and contributions to reserves. Fees differ widely between buildings, so compare what each one includes.",
    "Reserves are money set aside for large future repairs such as roofs, elevators and structural work. Florida has tightened rules around reserves and structural inspections for many older condo buildings in recent years, so ask what applies to the building you are considering.",
    "Before you buy, ask for the association's budget, the latest reserve study and recent inspection reports, and ask whether any special assessments are planned.",
    "Insurance costs have risen across Florida. Get insurance quotes for your unit early, and ask what the association's master policy covers.",
    "A knowledgeable advisor and an attorney can help you read these documents and avoid surprises.",
  ]},
];
