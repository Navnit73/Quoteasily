import type { JobKey } from "./site";

type Item = { t: string; d: string };
type Faq = { q: string; a: string };

export type LandingPage = {
  slug: string;
  keyword: string; // the one compact keyword this page targets
  group: "trade" | "estimating" | "quoting";
  nav: string; // short label for menus
  title: string; // <title>, brand appended by template
  description: string;
  h1: string;
  sub: string;
  job: JobKey;
  pains: Item[];
  features: Item[];
  faqs: Faq[];
  related: string[];
  // Optional, page-specific sections. Pages without them render the shorter layout.
  headings?: { pains?: string; features?: string; faqs?: string };
  example?: { title: string; intro: string; lines: [desc: string, qty: number, unit: string, price: number][]; note: string };
  guide?: { title: string; body: string[] };
};

export const GROUPS = {
  trade: "By trade",
  estimating: "Construction estimating",
  quoting: "Quoting tools",
} as const;

export const PAGES: LandingPage[] = [
  // ───────────── By trade ─────────────
  {
    slug: "quoting-software-for-contractors",
    keyword: "quoting software for contractors",
    group: "trade",
    nav: "Contractors",
    title: "Quoting Software for Contractors: Send Quotes in Minutes",
    description:
      "Quoting software for contractors that turns site notes into branded, priced quotes in minutes. E-sign approval and automatic follow-ups built in.",
    h1: "Quoting Software for Contractors Who Would Rather Be on Site",
    sub: "Build a priced, branded quote from your phone before you leave the driveway. Clients approve and sign online, from any phone.",
    job: "remodel",
    pains: [
      { t: "Quotes written at night", d: "Evenings lost to spreadsheets and Word templates after a full day on the tools." },
      { t: "Slow replies lose jobs", d: "A clear price sent from the driveway beats one that turns up three days later." },
      { t: "Prices drift", d: "Old material costs in old templates quietly eat your margin on every job." },
    ],
    features: [
      { t: "Saved price book", d: "Your materials, labor rates and markups ready to drop into any quote." },
      { t: "Good / better / best", d: "Offer up to four options on one quote and let the client pick the one that fits their budget." },
      { t: "E-signature and deposit terms", d: "Clients sign from the same link they open the quote with, and the deposit due is printed right on it." },
      { t: "Automatic follow-ups", d: "Polite reminder emails go out 3 and 7 days after you send, until the client answers." },
    ],
    faqs: [
      { q: "How fast can I send my first quote?", a: "Pick your trade when you sign up and Quoteasily loads a starter price book and a quote template for it. Change the prices to yours, add a customer, and you can send a first quote the same day from your phone or a computer." },
      { q: "Does it work on my phone?", a: "Yes. It runs in any modern mobile browser, with large tap targets made for use on site. You can add it to your home screen like an app; there is nothing to download or update." },
      { q: "Can I ask for a deposit?", a: "Yes. Set a fixed or percentage deposit and it shows on the quote and on the signed PDF. The client pays you directly, the way your customers already pay." },
      { q: "What does the client see?", a: "A link to a clean quote page with your logo, the lines, totals, deposit and terms. They can accept and sign with a finger, or decline and tell you why. You see when they open it." },
      { q: "What happens after they sign?", a: "You both get the signed PDF by email. On Pro, you turn the accepted quote into an invoice in one tap and record payments as they come in." },
      { q: "Is there a free plan?", a: "Yes. Free includes 10 quotes a month for one person, with e-signature and branded PDFs. Pro adds unlimited quotes, automatic follow-ups, options and invoices." },
    ],
    related: ["builders-quoting-software", "contractor-estimating-software", "quote-and-invoice-software", "quoting-app"],
    headings: { pains: "Where quoting time and jobs slip away", features: "What changes when you quote in Quoteasily", faqs: "Contractor questions" },
    example: {
      title: "A bathroom refresh, priced in a few taps",
      intro: "Here is a small bathroom job built from the starter price books that come with Quoteasily. Every line is a saved item, so nothing is typed from scratch.",
      lines: [["Demolition & haul-away", 1, "lump", 750], ["Bathroom vanity, 36\"", 1, "ea", 850], ["Tile shower surround", 80, "sq ft", 32], ["Plumbing rough-in", 1, "lump", 1800]],
      note: "These are the illustrative starter prices every new account begins with; replace them with your own in the price book. A 25% deposit on this job is $1,490, printed on the quote and on the signed PDF.",
    },
    guide: {
      title: "How to price a remodeling quote so it holds up",
      body: [
        "Start from the scope, not the price. Walk the job and split it into sections the client recognizes: demolition, rough-in, finishes, cleanup. Sections make the quote easier to read, and easier to change when the client asks for a different tile or vanity, because you swap one line instead of rewriting the page.",
        "Price every line from cost plus markup. Enter what the material or sub costs you and the markup you need, and the price follows. Keep labor on its own lines in hours, so when a job runs long you can see where. The builder shows the profit on the whole quote before you send it, which is the moment to catch a job that only looks good.",
        "Write down what is included, what costs extra and when money is due. Your standard terms and the deposit amount print on every quote and on the signed PDF the client receives, so the conversation on site starts from the same page.",
        "Give the client a choice when budget is the question. Put a standard and an upgraded version of the job on one quote with [good / better / best options](/good-better-best-quoting-software) (on Pro). The client picks one and signs, and you don't re-quote. For larger projects that bring in several trades, see [estimating software for general contractors](/estimating-software-for-general-contractors).",
      ],
    },
  },
  {
    slug: "electrical-quoting-software",
    keyword: "quoting software for electricians",
    group: "trade",
    nav: "Electricians",
    title: "Electrical Quoting Software for Electricians",
    description:
      "Electrical quoting software built for electricians. Price panel upgrades, rewires and EV chargers from a saved price book and get approval online.",
    h1: "Electrical Quoting Software Built for Electricians",
    sub: "Quote panel upgrades, rewires and EV charger installs in minutes, with your real wire, device and labor prices.",
    job: "electrical",
    pains: [
      { t: "Copper prices change weekly", d: "Hard-coded wire prices in old quotes cost you money on every rewire." },
      { t: "Permits get forgotten", d: "Permit and inspection fees left off the quote come out of your pocket." },
      { t: "Callbacks for small jobs", d: "Answering every 'how much for an outlet?' call by hand eats your day." },
    ],
    features: [
      { t: "Electrical price book", d: "Devices, breakers, wire by the foot and labor per point, ready to use." },
      { t: "Assemblies", d: "Add a panel upgrade as one assembly that expands into the panel, labor hours and permit." },
      { t: "Permit line items", d: "Permit and inspection fees sit in the electrical price book, one tap away on every quote." },
      { t: "Photo attachments", d: "Attach panel photos so the client sees exactly what you're replacing." },
    ],
    faqs: [
      { q: "Can I quote while I'm still at the customer's house?", a: "Yes. Open Quoteasily in your phone's browser, pick the lines from your price book and send the quote by text or email before you leave. The customer can sign on their own phone while you're still there." },
      { q: "How do I keep wire prices current?", a: "Your price book holds your own costs. When copper moves, update the cost on the wire line once and every new quote uses it. Quotes you have already sent keep the price you agreed." },
      { q: "Can I add photos of the panel?", a: "Yes. Attach photos to any line so the customer sees what you're replacing and why the work is needed." },
      { q: "What are assemblies?", a: "An assembly adds a group of lines in one tap. The electrical starter pack includes a panel upgrade assembly: the panel, 8 hours of labor and the permit. Building your own assemblies is not available yet." },
      { q: "Is this different from electrical estimating software?", a: "This page is about quick quotes for service calls and small jobs. For bigger jobs with many circuits and quantities, see our electrical estimating software page." },
      { q: "Do customers need an account to sign?", a: "No. They open the link, review the quote and sign with a finger or a mouse. You both get the signed PDF by email." },
    ],
    related: ["electrical-estimating-software", "hvac-quoting-software", "plumbing-quoting-software", "service-quoting-software"],
    headings: { pains: "Why small electrical jobs leak money", features: "Built around how electricians quote", faqs: "Electrician questions" },
    example: {
      title: "A Level 2 EV charger, quoted on the service call",
      intro: "EV charger installs are a common call. Here is the quote built from the electrical starter price book while still standing in the customer's garage.",
      lines: [["Level 2 EV charger install", 1, "ea", 1100], ["Licensed electrician, extra wire run", 2, "hr", 110], ["Permit & inspection", 1, "lump", 275]],
      note: "Starter prices are illustrative and every account edits them. If the panel can't take the load, the panel upgrade assembly in the same price book adds a 200A panel, 8 labor hours and the permit in one tap.",
    },
    guide: {
      title: "How to price an electrical service call",
      body: [
        "Separate the trip from the work. Decide whether your service call charge covers the first hour or is credited against the job, and put it on the quote as its own line. A clear trip charge is easier for a customer to accept than a vague hourly figure.",
        "Price devices installed, not just the part. A receptacle or light fixture line should carry your time to fit it, or sit next to a labor line in hours. The starter price book prices devices like a GFCI receptacle or a recessed light as installed items, and you can change that to your own split.",
        "Never leave off the permit. Permit and inspection fees are where small jobs quietly lose money. Keep them as a line in your price book so they are one tap away, and mark the line as not taxable if your state doesn't tax fees.",
        "When a load check changes the scope, quote both versions. If the panel can't carry an EV charger or new circuits, put the job with and without the panel upgrade on one quote with [good / better / best options](/good-better-best-quoting-software) (on Pro), so the customer decides on the spot instead of waiting for a second visit. For larger work like rewires and new construction, see [electrical estimating software](/electrical-estimating-software).",
      ],
    },
  },
  {
    slug: "hvac-quoting-software",
    keyword: "hvac quoting software",
    group: "trade",
    nav: "HVAC",
    title: "HVAC Quoting Software With Tiered Options and Plans",
    description:
      "HVAC quoting software for installs and replacements. Offer good/better/best equipment, add maintenance plans and let homeowners approve online.",
    h1: "HVAC Quoting Software That Sells the Better System",
    sub: "Show homeowners three equipment options side by side, add a maintenance plan, and get the signed approval on the spot.",
    job: "hvac",
    pains: [
      { t: "Homeowners compare on price only", d: "A single number invites them to pick the cheapest bid in town." },
      { t: "Maintenance plans get skipped", d: "Recurring revenue is left on the table when plans aren't offered on every quote." },
      { t: "Equipment SKUs everywhere", d: "Copying model numbers and prices by hand leads to costly mistakes." },
    ],
    features: [
      { t: "Tiered equipment options", d: "Good, better and best systems on one quote, with efficiency and warranty side by side." },
      { t: "Maintenance plan add-ons", d: "Offer a yearly plan as a one-tap add-on to every install quote." },
      { t: "Equipment catalog", d: "Store units, line sets and accessories with your cost and markup." },
      { t: "Customer notes", d: "Add notes on financing, rebates or warranty terms right on the quote." },
    ],
    faqs: [
      { q: "Can I show rebates on the quote?", a: "Yes. Add rebates or incentives as negative line items so the net price is clear." },
      { q: "Does it work for service agreements?", a: "Yes. Add a maintenance plan as its own line, or as an optional add-on the homeowner can tick." },
      { q: "How do homeowners pick an option?", a: "They tap the option they want and sign from the same link." },
    ],
    related: ["hvac-estimating-software", "plumbing-quoting-software", "service-quoting-software", "electrical-quoting-software"],
  },
  {
    slug: "plumbing-quoting-software",
    keyword: "plumbing quoting software",
    group: "trade",
    nav: "Plumbers",
    title: "Plumbing Quoting Software for Fast Job Quotes",
    description:
      "Plumbing quoting software for water heaters, repipes and fixture installs. Flat-rate pricing, photos and instant online approval.",
    h1: "Plumbing Quoting Software for Same-Day Yeses",
    sub: "Quote water heaters, repipes and fixture swaps while you're still at the property, with flat-rate prices your customers trust.",
    job: "plumbing",
    pains: [
      { t: "Quoting from the van", d: "Scribbled prices on a notepad look unprofessional next to a branded quote." },
      { t: "Inconsistent pricing", d: "Two plumbers, two prices for the same job, and an annoyed customer." },
      { t: "No record of what was offered", d: "Disputes start when nobody can find what was quoted." },
    ],
    features: [
      { t: "Flat-rate price book", d: "Set prices for common jobs so every tech quotes the same way." },
      { t: "Repair or replace options", d: "Offer both on one quote and let the customer decide." },
      { t: "Before photos", d: "Attach photos of the leak or old unit to back up the price." },
      { t: "Signed approval log", d: "Every approved quote is stored with signature and timestamp." },
    ],
    faqs: [
      { q: "Can I charge a service call fee?", a: "Yes. The starter price book has a service call line. Put it on any quote, or leave it off when you credit it against the job." },
      { q: "Can I quote flat-rate prices?", a: "Yes. Save common jobs as single items in your price book, like a toilet replacement or a kitchen faucet install, and use them on any quote." },
      { q: "Can the customer choose between two water heaters?", a: "On Pro, yes. Put both on one quote as options; the customer picks one and signs, and the quote total follows their choice." },
      { q: "Can I add before photos?", a: "Yes. Attach photos to any line so the customer sees the leak, the corrosion or the old unit you're replacing." },
      { q: "What if the customer doesn't answer?", a: "On Pro, Quoteasily emails a polite reminder 3 and 7 days after you send, until they accept or decline. You can switch reminders off in settings." },
      { q: "Is this different from plumbing estimating software?", a: "This page is about quick quotes for service calls. Plumbing estimating software covers bigger jobs like remodels and new builds, with more lines and quantities." },
    ],
    related: ["plumbing-estimating-software", "hvac-quoting-software", "electrical-quoting-software", "service-quoting-software"],
    headings: { pains: "Where plumbing quotes go wrong", features: "Made for plumbing service work", faqs: "Plumber questions" },
    example: {
      title: "A water heater replacement, priced next to the tank",
      intro: "Water heater swaps are often quoted with the customer standing beside the old tank. The plumbing starter price book includes a water heater swap assembly that adds these three lines in one tap.",
      lines: [["50 gal gas water heater", 1, "ea", 1450], ["Licensed plumber", 4, "hr", 115], ["Haul-away old unit", 1, "ea", 85]],
      note: "Starter prices are illustrative; set your own. To offer a tankless unit as an upgrade, add it as a second option on the same quote (Pro) and the customer picks one when they sign.",
    },
    guide: {
      title: "How to price plumbing service work without losing margin",
      body: [
        "Decide flat rate or time and materials per type of job. Routine jobs like a toilet replacement or a faucet install suit a flat price, so the customer knows the number before you start. Diagnostic work and old-house repairs suit hourly lines, because you can't see inside the wall. Your price book can hold both: a flat item per job and a licensed plumber line per hour.",
        "Include the parts that get forgotten. Expansion tanks, shut-off valves, haul-away of the old unit and permit fees are easy to leave off a quote written in a hurry. Put them in your price book once; if they are optional, add them as add-ons the customer can tick.",
        "Back the price with photos. A picture of a corroded tank or a weeping joint, attached to the line it explains, does more than a paragraph of description, and it stays on the quote the customer signs.",
        "Price repipes by the foot. For a PEX repipe, enter the length as the quantity, or a formula such as fixtures × feet per fixture, and the line totals itself. For remodels and new-construction plumbing, see [plumbing estimating software](/plumbing-estimating-software).",
      ],
    },
  },
  {
    slug: "roofing-estimating-software",
    keyword: "best roofing estimating software",
    group: "trade",
    nav: "Roofers",
    title: "Roofing Estimating Software: Squares to Signed Quote",
    description:
      "Roofing estimating software that prices by the square. Shingles, underlayment, tear-off and ridge vent calculated for you, then sent for e-signature.",
    h1: "Roofing Estimating Software That Prices by the Square",
    sub: "Enter the squares and pitch. Shingles, underlayment, tear-off and waste are calculated, priced and ready to send.",
    job: "roofing",
    pains: [
      { t: "Waste factor guesswork", d: "Under-ordering means a second supply run; over-ordering eats margin." },
      { t: "Storm season backlog", d: "When every homeowner calls at once, slow estimates mean lost roofs." },
      { t: "Material options confuse buyers", d: "Explaining shingle lines over the phone rarely closes the job." },
    ],
    features: [
      { t: "Per-square pricing", d: "Price materials and labor per square, with pitch and waste multipliers." },
      { t: "Shingle line options", d: "Show standard, architectural and premium lines side by side." },
      { t: "Tear-off and disposal", d: "Tear-off is part of the re-roof assembly; add the dumpster as one more line." },
      { t: "Insurance-friendly PDFs", d: "Clean, itemized PDFs that homeowners can pass to their adjuster." },
    ],
    faqs: [
      { q: "Does it do aerial measurements?", a: "No. Enter the roof area from your own measurements or a report you already use, and Quoteasily handles the pricing." },
      { q: "How does pitch work?", a: "The re-roof assembly asks for the roof area and a pitch factor, then multiplies them for tear-off, labor and materials, with 10% extra on materials for waste. Change any of those numbers per job." },
      { q: "Can I show different shingle lines?", a: "On Pro, put each shingle line on the same quote as an option. The homeowner picks one and signs, and the total follows their choice." },
      { q: "Can I price repairs as well as re-roofs?", a: "Yes. Save repair items like pipe boots, flashing or decking sheets as flat-rate lines and use them on any quote." },
      { q: "Can homeowners send the quote to their insurer?", a: "Yes. Every quote has a clean, itemized PDF the homeowner can download or forward." },
      { q: "Can I add gutters?", a: "Yes. Add gutters and downspouts by the foot on the same estimate." },
    ],
    related: ["residential-estimating-software", "construction-bid-estimating-software", "concrete-estimating-software", "quoting-software-for-contractors"],
    headings: { pains: "Where roofing estimates lose money", features: "Built for pricing roofs", faqs: "Roofer questions" },
    example: {
      title: "A 2,000 sq ft asphalt re-roof",
      intro: "Here is a re-roof built with the roofing starter pack's re-roof assembly: 2,000 sq ft of roof at a 1.12 pitch factor gives 2,240 sq ft of tear-off and labor, and 2,464 sq ft of materials once 10% waste is added.",
      lines: [["Tear-off & disposal", 2240, "sq ft", 1.5], ["Synthetic underlayment", 2464, "sq ft", 0.6], ["Architectural shingles", 2464, "sq ft", 3.2], ["Roofing labor", 2240, "sq ft", 2.4], ["Ridge vent", 40, "lf", 9], ["Drip edge", 180, "lf", 3.5], ["Pipe boot", 3, "ea", 65], ["Dumpster", 1, "ea", 650]],
      note: "Starter prices are illustrative; set your own per square foot or per square. With the roofing default of a 40% deposit, the deposit on this job is shown on the quote and the signed PDF.",
    },
    guide: {
      title: "How to estimate a re-roof that holds its margin",
      body: [
        "Measure the roof, then let pitch and waste do the math. Enter the flat roof area and a pitch factor (about 1.12 for a 6/12 roof), and the assembly works out the real surface for tear-off and labor. Materials get 10% on top for waste, starter courses and cuts. Adjust the waste for cut-up roofs with many valleys and hips.",
        "Keep tear-off, materials and labor on separate lines. When a homeowner asks why the price is what it is, separate lines answer it. They also show you where a job went over: a second layer of shingles under the first, or decking that needs replacing once the old roof is off.",
        "Price the surprises before they happen. Rotten decking is the classic one. Put a decking replacement line in at a per-sheet price, and say in your terms how many sheets are included, so the homeowner knows what happens if more is found.",
        "Offer the shingle choice on the quote. Standard and upgraded shingle lines side by side let the homeowner choose without a second visit ([good / better / best options](/good-better-best-quoting-software) are on Pro). For larger residential work, see [residential estimating software](/residential-estimating-software).",
      ],
    },
  },
  {
    slug: "landscape-estimating-software",
    keyword: "landscape estimating software",
    group: "trade",
    nav: "Landscapers",
    title: "Landscape Estimating Software for Landscapers",
    description:
      "Landscape estimating software for patios, planting and maintenance. Price by area, crew hours and plant count, then win the job online.",
    h1: "Landscape Estimating Software for Design-Build and Maintenance",
    sub: "Price patios, planting and seasonal maintenance by area, plant count and crew hours, and send a quote homeowners can say yes to.",
    job: "landscape",
    pains: [
      { t: "Crew hours underestimated", d: "Labor overruns are the fastest way to lose money on a hardscape job." },
      { t: "Plant lists by hand", d: "Counting and pricing plants line by line takes hours." },
      { t: "Recurring work quoted once", d: "Maintenance contracts need renewing, and many slip away." },
    ],
    features: [
      { t: "Area-based pricing", d: "Price pavers, mulch and sod per square foot or yard." },
      { t: "Crew hours on every quote", d: "Price crew labor by the hour next to materials, so time on site is never left off." },
      { t: "Plant catalog", d: "Store plants by size with your cost and markup." },
      { t: "Maintenance visits", d: "Price weekly or seasonal visits as their own section or as an optional add-on." },
    ],
    faqs: [
      { q: "Does it handle hardscape as well as planting?", a: "Yes. Patios, walls and drainage are priced by area or length with base materials included." },
      { q: "Can I quote seasonal maintenance?", a: "Yes. Put maintenance visits in their own section. Next season, duplicate last year's quote, update the prices and resend." },
      { q: "Can I show design options?", a: "Yes. Offer two or three design packages on one quote." },
    ],
    related: ["concrete-estimating-software", "service-quoting-software", "residential-estimating-software", "quoting-software-for-small-business"],
  },
  {
    slug: "painting-estimate-software",
    keyword: "painting estimate software",
    group: "trade",
    nav: "Painters",
    title: "Painting Estimate Software for Interior and Exterior Jobs",
    description:
      "Painting estimate software that prices walls, ceilings and trim by area. Work out paint and labor with quantity formulas, then send a branded quote.",
    h1: "Painting Estimate Software That Prices and Sends the Job",
    sub: "Enter your measured surfaces and get labor, materials and a clean quote. Interior or exterior, residential or commercial.",
    job: "painting",
    pains: [
      { t: "Gallons by gut feel", d: "Running out mid-job or returning cans both cost time." },
      { t: "Prep work unpaid", d: "Patching and sanding often go unpriced and unpaid." },
      { t: "Color changes mid-quote", d: "Re-writing quotes for every client change wastes evenings." },
    ],
    features: [
      { t: "Surface-based pricing", d: "Walls, ceilings, trim and doors priced per square foot or per foot." },
      { t: "Quantity formulas", d: "Type area × coats ÷ coverage in the quantity box and the gallons work themselves out." },
      { t: "Prep line items", d: "Patching, caulking and masking priced as their own lines." },
      { t: "Quick revisions", d: "Duplicate a quote, change rooms or finish, resend in seconds." },
    ],
    faqs: [
      { q: "Can I price exterior jobs?", a: "Yes. Price siding, trim and decks by area with access or height surcharges." },
      { q: "Does it account for coats?", a: "Yes. Set coats per surface and the paint quantity updates." },
      { q: "Can I offer paint grades?", a: "Yes. Show standard and premium paint options on the same quote." },
    ],
    related: ["remodeling-estimating-software", "residential-estimating-software", "quoting-software-for-small-business", "quoting-app"],
  },
  {
    slug: "concrete-estimating-software",
    keyword: "concrete estimating software",
    group: "trade",
    nav: "Concrete",
    title: "Concrete Estimating Software for Slabs and Flatwork",
    description:
      "Concrete estimating software for driveways, slabs and flatwork. Calculate yards, rebar and labor, then send a priced quote for approval.",
    h1: "Concrete Estimating Software for Slabs, Driveways and Flatwork",
    sub: "Enter area and thickness. Yards, rebar, forms and labor are priced for you and ready to send.",
    job: "concrete",
    pains: [
      { t: "Yardage mistakes", d: "A short pour is a disaster; an over-order is wasted money." },
      { t: "Demo left off", d: "Breaking out and hauling old concrete is easy to forget." },
      { t: "Finish upgrades unsold", d: "Stamped and colored finishes rarely get offered on paper quotes." },
    ],
    features: [
      { t: "Volume calculator", d: "Yards from area and thickness with your waste allowance." },
      { t: "Reinforcement lines", d: "Rebar, mesh and fibers priced per square foot." },
      { t: "Demo & haul-off", d: "Removal priced by area with disposal fees." },
      { t: "Finish options", d: "Broom, stamped or exposed aggregate as selectable options." },
    ],
    faqs: [
      { q: "Can I estimate foundations?", a: "Yes. Price footings and walls by linear foot or volume." },
      { q: "Does it handle commercial flatwork?", a: "Yes. Use the same calculators for larger slabs and add equipment lines." },
      { q: "Can I include pump truck costs?", a: "Yes. Add equipment as flat-rate or hourly items." },
    ],
    related: ["landscape-estimating-software", "construction-cost-estimating-software", "specialty-contractor-estimating-software", "roofing-estimating-software"],
  },
  {
    slug: "builders-quoting-software",
    keyword: "builders quoting software",
    group: "trade",
    nav: "Builders",
    title: "Builders Quoting Software: Quotes, Variations and Approvals",
    description:
      "Builders quoting software for extensions, renovations and new builds. Stage-based quotes, variations and client approvals in one place.",
    h1: "Builders Quoting Software for Extensions, Renos and New Builds",
    sub: "Quote by stage, track variations, and keep every client approval signed and on record.",
    job: "build",
    pains: [
      { t: "Variations eat profit", d: "Changes agreed on site but never priced or signed." },
      { t: "Big quotes take days", d: "Pulling subcontractor prices into one quote is slow." },
      { t: "Clients lose track", d: "Without a clear stage breakdown, payment schedules cause friction." },
    ],
    features: [
      { t: "Stage-based quotes", d: "Group costs by stage, such as slab, frame, lock-up and fit-out." },
      { t: "Variation quotes", d: "Price and get sign-off on changes before the work starts." },
      { t: "Sub prices in", d: "Add subcontractor quotes with your margin on top." },
      { t: "Progress payment schedule", d: "Link payment claims to each stage of the quote." },
    ],
    faqs: [
      { q: "Can I price variations on site?", a: "Yes. Quoteasily runs in your phone's browser, so you can price variations on site." },
      { q: "Can I add subcontractor quotes?", a: "Yes. Add sub quotes as line items and apply your markup." },
      { q: "How do variations work?", a: "Create a variation linked to the original quote; the client signs it before work begins." },
    ],
    related: ["home-builder-estimating-software", "estimating-software-for-general-contractors", "remodeling-estimating-software", "quoting-app"],
  },
  {
    slug: "remodeling-estimating-software",
    keyword: "remodeling estimating software",
    group: "trade",
    nav: "Remodelers",
    title: "Remodeling Estimating Software for Kitchens and Baths",
    description:
      "Remodeling and renovation estimating software for kitchens, baths and additions. Room-by-room pricing, allowances and client selections.",
    h1: "Remodeling Estimating Software for Kitchens, Baths and Additions",
    sub: "Estimate room by room, set allowances for finishes, and let clients choose upgrades right on the quote.",
    job: "remodel",
    pains: [
      { t: "Selections change everything", d: "Every tile or fixture change means rewriting the estimate." },
      { t: "Hidden conditions", d: "Rot and old wiring behind walls need a clear allowance up front." },
      { t: "Long sales cycles", d: "Homeowners stall when quotes are hard to read." },
    ],
    features: [
      { t: "Room-by-room sections", d: "Break estimates into kitchen, bath and so on, with subtotals." },
      { t: "Allowances", d: "Set finish allowances so clients know what's included." },
      { t: "Upgrade options", d: "Optional line items clients can tick to add." },
      { t: "Renovation templates", d: "Start from a kitchen or bath template and adjust." },
    ],
    faqs: [
      { q: "Is it suitable for renovation contractors?", a: "Yes. It's built for renovation estimating: allowances, selections and change orders." },
      { q: "Can clients choose finishes on the quote?", a: "Yes. Optional items update the total as the client selects them." },
      { q: "Does it handle change orders?", a: "Yes. Change orders are linked to the original estimate and signed online." },
    ],
    related: ["residential-estimating-software", "builders-quoting-software", "painting-estimate-software", "home-builder-estimating-software"],
  },
  {
    slug: "home-builder-estimating-software",
    keyword: "home builder estimating software",
    group: "trade",
    nav: "Home builders",
    title: "Home Builder Estimating Software for Custom Homes",
    description:
      "Home builder estimating software for custom and spec homes. Cost by phase and square foot, track allowances and send professional estimates.",
    h1: "Home Builder Estimating Software for Custom and Spec Homes",
    sub: "Estimate by phase and square foot, reuse plans, and send buyers a clear, professional estimate.",
    job: "build",
    pains: [
      { t: "Plans re-estimated from zero", d: "Similar homes priced from a blank sheet every time." },
      { t: "Cost per sq ft unknown", d: "Without tracking, you can't tell which plans make money." },
      { t: "Buyer upgrades untracked", d: "Upgrades agreed in the showroom go missing from the contract." },
    ],
    features: [
      { t: "Phase cost codes", d: "Site work, foundation, framing, MEP and finishes as standard phases." },
      { t: "Plan templates", d: "Save each floor plan as a template and adjust per lot." },
      { t: "Cost per square foot", d: "See cost and price per square foot on every estimate." },
      { t: "Upgrade packages", d: "Offer buyer upgrades as selectable options." },
    ],
    faqs: [
      { q: "Can I reuse an estimate for a similar home?", a: "Yes. Duplicate a plan template and change only what's different." },
      { q: "Does it work for small builders?", a: "Yes. It's designed for builders doing a handful to a few dozen homes a year." },
      { q: "Can I export for my lender?", a: "Yes. Export a phase-by-phase PDF for financing." },
    ],
    related: ["builders-quoting-software", "residential-estimating-software", "construction-cost-estimating-software", "estimating-software-for-general-contractors"],
  },
  {
    slug: "electrical-estimating-software",
    keyword: "electrical estimating software",
    group: "trade",
    nav: "Electrical estimating",
    title: "Electrical Estimating Software for Small Contractors",
    description:
      "Electrical estimating software for small contractors. Count devices, price wire runs and labor units, then send a detailed bid in minutes.",
    h1: "Electrical Estimating Software for Small Electrical Contractors",
    sub: "Count devices, price wire runs and apply labor units, then send a detailed bid without a spreadsheet.",
    job: "electrical",
    pains: [
      { t: "Spreadsheet bids", d: "Formulas break and old prices hide in hidden tabs." },
      { t: "Labor units guessed", d: "Bids without labor units are either too high or too thin." },
      { t: "Tight bid deadlines", d: "Commercial bids due tomorrow need speed you don't have." },
    ],
    features: [
      { t: "Device counts", d: "Enter counts for receptacles, switches and fixtures; the materials follow." },
      { t: "Labor units", d: "Set labor hours per device or assembly for consistent bids." },
      { t: "Wire run pricing", d: "Price wire and conduit by the foot from current costs." },
      { t: "Bid summaries", d: "Material, labor, overhead and profit broken out clearly." },
    ],
    faqs: [
      { q: "Is it a good fit for a small electrical shop?", a: "Yes. It's built for shops of 1–20 people who want accurate bids without enterprise complexity or pricing." },
      { q: "Can I do residential and commercial?", a: "Yes. Use separate templates for residential service and commercial bids." },
      { q: "Does it include takeoff from drawings?", a: "You enter counts from your plans; we focus on fast, accurate pricing. See our takeoff page for details." },
    ],
    related: ["electrical-quoting-software", "specialty-contractor-estimating-software", "takeoff-and-estimating-software", "estimating-software-for-small-contractors"],
  },
  {
    slug: "plumbing-estimating-software",
    keyword: "plumbing estimating software",
    group: "trade",
    nav: "Plumbing estimating",
    title: "Plumbing Estimating Software for Repipes and New Builds",
    description:
      "Plumbing estimating software for repipes, remodels and new construction. Fixture counts, pipe runs and labor priced in one estimate.",
    h1: "Plumbing Estimating Software for Repipes and New Construction",
    sub: "Estimate by fixture count and pipe run, apply labor rates, and send a bid that holds up on bigger jobs.",
    job: "plumbing",
    pains: [
      { t: "Rough-in costs missed", d: "Underground and rough-in work is easy to underprice." },
      { t: "Fittings add up", d: "Small fittings across a whole house add up to real money." },
      { t: "GC bids need detail", d: "General contractors want itemized numbers, not one lump sum." },
    ],
    features: [
      { t: "Fixture-based estimating", d: "Price per fixture with rough-in and finish phases." },
      { t: "Pipe run pricing", d: "PEX, copper and PVC priced by the foot with fittings allowance." },
      { t: "Phase breakdown", d: "Underground, rough-in and trim-out as separate phases." },
      { t: "GC-ready bids", d: "Itemized PDF with clear inclusions and exclusions." },
    ],
    faqs: [
      { q: "Can I bid new construction?", a: "Yes. Use fixture counts per unit and duplicate across similar units." },
      { q: "Are inclusions and exclusions supported?", a: "Yes. Add standard notes to every bid automatically." },
      { q: "What about small service jobs?", a: "For quick jobs, see our plumbing quoting software page." },
    ],
    related: ["plumbing-quoting-software", "hvac-estimating-software", "specialty-contractor-estimating-software", "construction-bid-estimating-software"],
  },
  {
    slug: "hvac-estimating-software",
    keyword: "hvac estimating software",
    group: "trade",
    nav: "HVAC estimating",
    title: "HVAC Estimating Software for Installs and Ductwork",
    description:
      "HVAC estimating software for system installs, ductwork and commercial bids. Price equipment, duct runs and labor with accurate margins.",
    h1: "HVAC Estimating Software for Systems, Ductwork and Bids",
    sub: "Estimate equipment, duct runs and labor with your real margins, from a single residential changeout to a commercial bid.",
    job: "hvac",
    pains: [
      { t: "Ductwork underpriced", d: "Fittings and labor on duct runs are where margin disappears." },
      { t: "Equipment price changes", d: "Distributor price lists change and old estimates don't." },
      { t: "Commercial bids take too long", d: "Big bids tie up your best estimator for days." },
    ],
    features: [
      { t: "Equipment library", d: "Units, coils and accessories with cost and markup." },
      { t: "Duct run pricing", d: "Price duct by length and size with fittings allowance." },
      { t: "Labor by task", d: "Set hours per task for consistent estimates across your team." },
      { t: "Margin view", d: "See gross margin on every estimate before you send." },
    ],
    faqs: [
      { q: "Can I bulk-update equipment prices?", a: "Yes. Update a category by percentage when your distributor raises prices." },
      { q: "Does it work for commercial HVAC?", a: "Yes. Use sections for each zone or floor and roll up to one bid." },
      { q: "Is there a quicker option for homeowners?", a: "Yes. See our HVAC quoting software page for fast tiered quotes." },
    ],
    related: ["hvac-quoting-software", "plumbing-estimating-software", "electrical-estimating-software", "specialty-contractor-estimating-software"],
  },
  {
    slug: "estimating-software-for-general-contractors",
    keyword: "estimating software for general contractors",
    group: "trade",
    nav: "General contractors",
    title: "Estimating Software for General Contractors",
    description:
      "Estimating software for general contractors. Put subcontractor prices, your own work and your markup into one clear, sectioned estimate.",
    h1: "Estimating Software for General Contractors",
    sub: "Enter sub prices by section, add overhead and profit, and send one clear number to the owner.",
    job: "commercial",
    pains: [
      { t: "Sub bids in your inbox", d: "Bids arrive in PDFs and emails and get retyped into spreadsheets." },
      { t: "Scope gaps", d: "Missing scope between trades turns into unpaid work." },
      { t: "Markup inconsistency", d: "Overhead and profit applied differently on every job." },
    ],
    features: [
      { t: "Sections by trade", d: "Organize the estimate in sections, by trade or by phase, the way you already think about the job." },
      { t: "Sub prices as lines", d: "Enter each sub's price as a line with your markup, next to your own labor and materials." },
      { t: "Overhead and profit", d: "Set markup per line and see your profit on the whole estimate before you send it." },
      { t: "Owner-ready proposal", d: "A clean PDF with your scope, terms and exclusions, signed online." },
    ],
    faqs: [
      { q: "Is it built for small or large general contractors?", a: "Small and mid-size GCs. If you need enterprise scheduling and accounting in one system, a larger platform may suit you better." },
      { q: "Can I compare sub bids?", a: "Not side by side. Enter the sub price you're carrying as a line in its section; you can duplicate the estimate to try another sub's number." },
      { q: "Does it support cost codes?", a: "Not as a separate field. Many GCs name their sections after their divisions or cost codes." },
    ],
    related: ["construction-estimating-software", "construction-bid-estimating-software", "builders-quoting-software", "contractor-estimating-software"],
  },
  {
    slug: "residential-estimating-software",
    keyword: "residential estimating software",
    group: "trade",
    nav: "Residential",
    title: "Residential Estimating Software for Home Projects",
    description:
      "Residential estimating software for remodels, additions and repairs. Homeowner-friendly estimates with options, e-sign and deposits.",
    h1: "Residential Estimating Software Homeowners Understand",
    sub: "Clear, itemized estimates with options and photos. Homeowners understand the price and sign faster.",
    job: "remodel",
    pains: [
      { t: "Confusing estimates", d: "Contractor jargon makes homeowners hesitate or shop around." },
      { t: "No way to upsell", d: "One fixed price leaves upgrades unsold." },
      { t: "Deposit terms unclear", d: "Homeowners don't know what's due when, so the start date slips." },
    ],
    features: [
      { t: "Plain-language line items", d: "Write descriptions homeowners actually understand." },
      { t: "Optional upgrades", d: "Let homeowners tick add-ons and see the new total." },
      { t: "Photos & notes", d: "Attach photos and notes to explain each section." },
      { t: "Deposit on the quote", d: "The deposit due shows on the quote and the signed PDF, so there's no confusion about the start." },
    ],
    faqs: [
      { q: "Who is it built for?", a: "Small residential contractors who want estimates that are quick to build and easy for homeowners to read." },
      { q: "Does it work for residential construction?", a: "Yes. From repairs to additions and new homes." },
      { q: "Can I brand my estimates?", a: "Yes. Add your logo, colors and terms." },
    ],
    related: ["remodeling-estimating-software", "home-builder-estimating-software", "roofing-estimating-software", "painting-estimate-software"],
  },
  {
    slug: "specialty-contractor-estimating-software",
    keyword: "specialty contractor estimating software",
    group: "trade",
    nav: "Specialty trades",
    title: "Specialty Contractor Estimating Software",
    description:
      "Estimating software for specialty contractors: flooring, drywall, glazing, insulation and more. Custom units, assemblies and margins.",
    h1: "Estimating Software for Specialty Contractors",
    sub: "Flooring, drywall, glazing, insulation, fencing: set your own units and assemblies and estimate the way your trade works.",
    job: "commercial",
    pains: [
      { t: "Generic tools don't fit", d: "Construction software built for GCs ignores how your trade prices work." },
      { t: "Units don't match", d: "You price per board, per pane or per roll, not per 'item'." },
      { t: "GC bid requests pile up", d: "Too many invites, not enough time to bid them all." },
    ],
    features: [
      { t: "Custom units", d: "Price in any unit your trade uses." },
      { t: "Quantity formulas", d: "Enter area × waste factor in the quantity box and the material works itself out." },
      { t: "Bid templates", d: "Standard inclusions, exclusions and terms per trade." },
      { t: "Quick duplication", d: "Copy a past bid and adjust quantities in minutes." },
    ],
    faqs: [
      { q: "Which trades does this support?", a: "Any trade. You define the units and the price book." },
      { q: "Can I bid to general contractors?", a: "Yes. Send itemized bids with clear scope and exclusions." },
      { q: "Is there a template for my trade?", a: "Start from the closest template and adjust the units and prices to match how you work." },
    ],
    related: ["estimating-software-for-small-contractors", "electrical-estimating-software", "concrete-estimating-software", "construction-bid-estimating-software"],
  },

  // ───────────── Construction estimating ─────────────
  {
    slug: "contractor-estimating-software",
    keyword: "contractor estimating software",
    group: "estimating",
    nav: "Contractor estimating",
    title: "Contractor Estimating Software: Accurate Bids, Fast",
    description:
      "Contractor estimating software for accurate, fast bids. Price books, assemblies, markup control and one-click quotes for any trade.",
    h1: "Contractor Estimating Software for Accurate, Fast Bids",
    sub: "Build estimates from your own price book and assemblies, control margin on every line, and turn it into a quote with one click.",
    job: "commercial",
    pains: [
      { t: "Estimates aren't repeatable", d: "Every estimator prices the same job differently." },
      { t: "Margin is invisible", d: "You find out a job lost money after it's done." },
      { t: "Estimate-to-quote retyping", d: "Copying numbers from the estimate into a quote introduces errors." },
    ],
    features: [
      { t: "Shared price book", d: "One source of truth for materials, labor and equipment." },
      { t: "Assemblies", d: "Reusable groups of items for common work." },
      { t: "Margin control", d: "Set target margins and see them before you send." },
      { t: "One-click quote", d: "Turn the estimate into a branded client quote instantly." },
    ],
    faqs: [
      { q: "What's the difference between an estimate and a quote?", a: "The estimate is your internal cost build-up; the quote is the client-facing price. Quoteasily keeps both linked." },
      { q: "Does it work for a small team?", a: "Yes. It's built for teams of 1–50, with roles so estimators and office staff see what they need." },
      { q: "Can I import my existing prices?", a: "Yes. Import a CSV of materials and labor rates." },
    ],
    related: ["construction-estimating-software", "estimating-software-for-small-contractors", "quoting-software-for-contractors", "construction-cost-estimating-software"],
  },
  {
    slug: "construction-estimating-software",
    keyword: "construction estimating software",
    group: "estimating",
    nav: "Construction estimating",
    title: "Construction Estimating Software for Growing Contractors",
    description:
      "Construction estimating software that turns quantities into priced estimates and client quotes. Built for small and mid-size contractors.",
    h1: "Construction Estimating Software Without the Enterprise Price Tag",
    sub: "Quantities in, priced estimate out. Then a client-ready quote, e-signature and deposit, all in one place.",
    job: "commercial",
    pains: [
      { t: "Enterprise tools are overkill", d: "Months of training and five-figure contracts for features you won't use." },
      { t: "Spreadsheets don't scale", d: "One broken formula can wreck a bid." },
      { t: "Disconnected steps", d: "Estimating, quoting and invoicing in three different tools." },
    ],
    features: [
      { t: "Quantity-driven pricing", d: "Enter quantities and the costs calculate from your price book." },
      { t: "Cost codes", d: "Organize by phase, division or your own codes." },
      { t: "Estimate to quote to invoice", d: "One record from first estimate to final invoice." },
      { t: "Team access", d: "Estimators, PMs and owners each see what they need." },
    ],
    faqs: [
      { q: "Which construction estimating programs is this an alternative to?", a: "It's a simpler alternative to heavy desktop estimating programs and spreadsheets for small and mid-size contractors." },
      { q: "Does it work online?", a: "Yes. It's fully online, with no installs, on any device." },
      { q: "How long does setup take?", a: "Import your materials and labor rates from a CSV and start estimating straight away." },
    ],
    related: ["contractor-estimating-software", "construction-estimating-software-for-small-business", "online-construction-estimating-software", "best-construction-estimating-app"],
  },
  {
    slug: "construction-estimating-software-for-small-business",
    keyword: "construction estimating software for small business",
    group: "estimating",
    nav: "Small construction business",
    title: "Construction Estimating Software for Small Business",
    description:
      "Construction estimating software for small business owners who estimate, quote and invoice themselves. Simple setup, fair pricing.",
    h1: "Construction Estimating Software for Small Businesses",
    sub: "For owners who estimate, quote and invoice themselves. Simple enough to learn in an afternoon, solid enough to run the business on.",
    job: "remodel",
    pains: [
      { t: "You are the estimator", d: "And the PM, and the bookkeeper. Every hour counts." },
      { t: "Tools priced for big firms", d: "Per-seat enterprise pricing doesn't fit a 3-person crew." },
      { t: "Cash flow gaps", d: "Slow quotes and slow invoices mean slow payments." },
    ],
    features: [
      { t: "Quick-start templates", d: "Pre-built templates for common construction jobs." },
      { t: "Small-team pricing", d: "Plans that fit a small business, including a free tier." },
      { t: "Deposits and invoices", d: "Show the deposit on the quote, then turn the accepted quote into an invoice on Pro." },
      { t: "Mobile friendly", d: "Estimate from the truck, not just the office." },
    ],
    faqs: [
      { q: "Is there a free plan?", a: "Yes. The free plan covers a limited number of quotes per month, so you can try it on real jobs." },
      { q: "Do I need accounting knowledge?", a: "No. Totals, tax and deposits are calculated for you." },
      { q: "Can I add team members later?", a: "Yes. Add users as you grow." },
    ],
    related: ["estimating-software-for-small-contractors", "quoting-software-for-small-business", "construction-estimating-software", "free-quoting-software"],
  },
  {
    slug: "construction-quoting-software",
    keyword: "construction quoting software",
    group: "estimating",
    nav: "Construction quoting",
    title: "Construction Quoting Software and Quotation Tool",
    description:
      "Construction quoting and quotation software. Send professional construction quotes with scope, terms and e-signature, and track every approval.",
    h1: "Construction Quoting Software That Wins More Bids",
    sub: "Professional construction quotations with scope, terms and payment schedule. Sent, tracked and signed online.",
    job: "commercial",
    pains: [
      { t: "Quotes look amateur", d: "A Word document next to a polished competitor quote loses trust." },
      { t: "No idea if it was read", d: "You don't know whether the client opened the quote." },
      { t: "Terms get disputed", d: "Vague scope and terms cause arguments later." },
    ],
    features: [
      { t: "Branded quotation templates", d: "Your logo, colors and standard terms on every quote." },
      { t: "View tracking", d: "See when a client opens your quote and follow up at the right time." },
      { t: "Scope & exclusions", d: "Standard scope notes keep expectations clear." },
      { t: "Payment schedule", d: "Deposit and progress payments laid out on the quote." },
    ],
    faqs: [
      { q: "Does it do estimating as well as quotes?", a: "Both. Estimate your costs, then send a client quotation from the same job." },
      { q: "Can I set quote expiry dates?", a: "Yes. Quotes expire automatically and clients are reminded beforehand." },
      { q: "Can clients request changes?", a: "Yes. Clients can comment and you can resend a revised version." },
    ],
    related: ["construction-bid-estimating-software", "quoting-software-for-contractors", "quote-management-software", "builders-quoting-software"],
  },
  {
    slug: "construction-bid-estimating-software",
    keyword: "construction bid estimating software",
    group: "estimating",
    nav: "Bid estimating",
    title: "Construction Bid Estimating Software for Winning Bids",
    description:
      "Construction bidding and estimating software. Build bids from quantities and sub prices, track bid status and win more work.",
    h1: "Construction Bid Estimating Software That Keeps You Bidding",
    sub: "Build bids from quantities and sub prices, track every bid's status, and learn which jobs you actually win.",
    job: "commercial",
    pains: [
      { t: "Too many bid invites", d: "You can't bid them all, and don't know which to skip." },
      { t: "Bid status unknown", d: "Pending, won, lost? Nobody tracks it." },
      { t: "Late-night bid days", d: "Pulling numbers together at the last minute leads to mistakes." },
    ],
    features: [
      { t: "Bid status", d: "Every bid shows as draft, sent, viewed, accepted or declined, so nothing is left hanging." },
      { t: "Win rate reports", d: "See your win rate and won value by period and by person on the Team plan." },
      { t: "Bid templates", d: "Reuse structure and notes from past bids." },
      { t: "Alternates", d: "Add alternates and allowances clearly to every bid." },
    ],
    faqs: [
      { q: "Does it replace a bid board?", a: "It tracks the bids you choose to pursue; you can keep using your favorite bid board for finding projects." },
      { q: "Can I add alternates?", a: "Yes. Alternates are shown separately so the base bid stays clean." },
      { q: "Can multiple estimators work on one bid?", a: "Yes. Team members can edit sections of the same bid." },
    ],
    related: ["estimating-software-for-general-contractors", "construction-quoting-software", "takeoff-and-estimating-software", "construction-estimating-software"],
  },
  {
    slug: "takeoff-and-estimating-software",
    keyword: "takeoff and estimating software",
    group: "estimating",
    nav: "Takeoff & estimating",
    title: "Takeoff and Estimating Software for Contractors",
    description:
      "Takeoff and estimating software that turns your measured quantities into priced estimates and quotes. Works with the plans you already use.",
    h1: "Takeoff and Estimating Software, From Quantities to Quote",
    sub: "Enter your measured quantities, apply your own prices, and send a quote the same day.",
    job: "commercial",
    pains: [
      { t: "Takeoff and pricing are separate", d: "Measuring in one tool and pricing in another wastes hours." },
      { t: "Quantities retyped", d: "Copying counts and lengths by hand introduces errors." },
      { t: "Revisions restart the work", d: "A plan revision means redoing the whole estimate." },
    ],
    features: [
      { t: "Quantity formulas", d: "Type the measured quantity, or a formula like length × height, and the line prices itself." },
      { t: "Price book import", d: "Bring your materials and labor rates in from a CSV file once, then reuse them on every job." },
      { t: "Quick revisions", d: "Duplicate the estimate when the plans change and adjust only what moved." },
      { t: "Same-day quotes", d: "Send a client quote straight from the estimate." },
    ],
    faqs: [
      { q: "Does Quoteasily do on-screen takeoff?", a: "No. Measure in your current tool, then enter the quantities. Quoteasily handles pricing, quoting and approval." },
      { q: "What can I import?", a: "Your price book, from a CSV file. Quantities are entered on each line, by hand or with a formula." },
      { q: "Do I still need a separate takeoff tool?", a: "For measuring from drawings, yes. Quoteasily takes over once you have quantities: pricing, quoting and approval." },
    ],
    related: ["construction-bid-estimating-software", "electrical-estimating-software", "construction-cost-estimating-software", "contractor-estimating-software"],
  },
  {
    slug: "construction-cost-estimating-software",
    keyword: "construction cost estimating software",
    group: "estimating",
    nav: "Cost estimating",
    title: "Construction Cost Estimating Software",
    description:
      "Construction cost estimating software that shows your cost, markup and profit on every line, so you protect margin before you bid.",
    h1: "Construction Cost Estimating Software That Protects Your Margin",
    sub: "See cost, markup and profit on every line, and know your margin before the client sees a number.",
    job: "build",
    pains: [
      { t: "Overhead forgotten", d: "Jobs look profitable until overhead is counted." },
      { t: "Labor burden ignored", d: "Wages without burden understate real labor cost." },
      { t: "No cost history", d: "You can't learn from past jobs without the data." },
    ],
    features: [
      { t: "Cost on every line", d: "Enter your cost and markup per line; the price and your profit follow." },
      { t: "Your real labor rates", d: "Put your burdened hourly cost in the price book once and every quote uses it." },
      { t: "Profit before you send", d: "See the job's total profit in the builder before the client sees a number." },
      { t: "Overhead as a line", d: "Add overhead as its own line so it is never forgotten." },
    ],
    faqs: [
      { q: "What's the difference between markup and margin?", a: "Markup is added to cost; margin is the share of price that's profit. A 25% markup is only a 20% margin. Quoteasily shows your markup on each line and your profit on the whole job." },
      { q: "Can I set overhead per job?", a: "Add overhead as its own line, as a fixed amount or built into your markup." },
      { q: "Is it suited to small firms?", a: "Yes. It's built for small and mid-size contractors who need clear costs without complexity." },
    ],
    related: ["construction-estimating-software", "contractor-estimating-software", "home-builder-estimating-software", "concrete-estimating-software"],
  },
  {
    slug: "best-construction-estimating-app",
    keyword: "best construction estimating app",
    group: "estimating",
    nav: "Estimating app",
    title: "The Construction Estimating App Built for the Jobsite",
    description:
      "A construction estimating app that works on the jobsite. Price jobs on your phone, add photos and send quotes before you leave.",
    h1: "The Construction Estimating App You'll Use on the Jobsite",
    sub: "Walk the job, price it on your phone, attach photos, and send the quote before you're back in the truck.",
    job: "remodel",
    pains: [
      { t: "Desktop-only software", d: "Estimates wait until you're back at the office." },
      { t: "Notes get lost", d: "Measurements on scrap paper disappear." },
      { t: "Clunky mobile apps", d: "Tiny screens and slow syncing make mobile estimating painful." },
    ],
    features: [
      { t: "Phone-first design", d: "Big tap targets and fast entry made for one-handed use." },
      { t: "Photos on line items", d: "Snap and attach photos right to the estimate." },
      { t: "Works on any device", d: "Phone, tablet or desktop, always in sync." },
      { t: "Send on the spot", d: "Text or email the quote before you leave the site." },
    ],
    faqs: [
      { q: "Do I need to download an app?", a: "No. Quoteasily runs in your phone's browser, and you can add it to your home screen like an app." },
      { q: "Does it work for residential and commercial?", a: "Yes. Use templates for each type of work." },
      { q: "Does it sync with the office?", a: "Yes. Everything is saved online and visible to your team instantly." },
    ],
    related: ["quoting-app", "online-construction-estimating-software", "construction-estimating-software", "builders-quoting-software"],
  },
  {
    slug: "estimating-software-for-small-contractors",
    keyword: "estimating software for small contractors",
    group: "estimating",
    nav: "Small contractors",
    title: "Estimating Software for Small Contractors",
    description:
      "Estimating software for small contractors and one-person crews. Accurate estimates, fast quotes and e-signature without the learning curve.",
    h1: "Estimating Software for Small Contractors and Solo Pros",
    sub: "Accurate estimates and professional quotes without a learning curve or a big monthly bill.",
    job: "painting",
    pains: [
      { t: "No time to learn software", d: "You need something that works in an afternoon, not a month." },
      { t: "Underpricing to win", d: "Without solid numbers, you guess low to be safe." },
      { t: "Looking small", d: "Handwritten quotes make a small business look smaller." },
    ],
    features: [
      { t: "Trade starter kits", d: "Pre-loaded items for your trade to get going fast." },
      { t: "Profit check", d: "See your profit on every job before you send it." },
      { t: "Pro-looking quotes", d: "Branded quotes that make a one-person shop look established." },
      { t: "Affordable plans", d: "Start free, upgrade when it pays for itself." },
    ],
    faqs: [
      { q: "How long does it take to learn?", a: "If you can fill in a spreadsheet, you can build an estimate. Trade starter kits cover the common items." },
      { q: "Can I use it alone?", a: "Yes. Start on your own and add crew when you hire." },
      { q: "Is there a contract?", a: "No. Plans are month-to-month and you can cancel anytime." },
    ],
    related: ["construction-estimating-software-for-small-business", "specialty-contractor-estimating-software", "quoting-software-for-small-business", "contractor-estimating-software"],
  },
  {
    slug: "online-construction-estimating-software",
    keyword: "online construction estimating software",
    group: "estimating",
    nav: "Online estimating",
    title: "Online Construction Estimating Software",
    description:
      "Online construction estimating software with nothing to install. Estimate from any device, share with your team and send quotes from the cloud.",
    h1: "Online Construction Estimating Software, Nothing to Install",
    sub: "Estimate from any device, share with your team, and send quotes from the cloud. No installs, no license keys.",
    job: "commercial",
    pains: [
      { t: "Desktop licenses", d: "Software tied to one office computer slows the whole team." },
      { t: "Version chaos", d: "Which spreadsheet is the latest? Nobody knows." },
      { t: "Remote estimators", d: "Sharing files back and forth by email wastes time." },
    ],
    features: [
      { t: "Cloud-based", d: "Open in any browser, on any device." },
      { t: "One shared copy", d: "Everyone opens the latest version, and the app warns you before two people overwrite each other." },
      { t: "Automatic backups", d: "Every change saved; nothing lost." },
      { t: "Share links", d: "Send a secure link instead of attachments." },
    ],
    faqs: [
      { q: "Is my data secure?", a: "Yes. Data is encrypted in transit and at rest, with regular backups." },
      { q: "Does it work offline?", a: "You need a connection to sync; drafts are saved as you go." },
      { q: "Can I export my data?", a: "Yes. Export your price book and customers to CSV and download any quote as a PDF." },
    ],
    related: ["construction-estimating-software", "best-construction-estimating-app", "takeoff-and-estimating-software", "quote-management-software"],
  },

  // ───────────── Quoting tools ─────────────
  {
    slug: "quote-and-invoice-software",
    keyword: "quote and invoice software",
    group: "quoting",
    nav: "Quote & invoice",
    title: "Quote and Invoice Software: Approved Quote to Paid Invoice",
    description:
      "Quote and invoice software that turns an accepted quote into an invoice in one click. Record payments and see what is still owed.",
    h1: "Quote and Invoice Software, From Approved Quote to Paid Invoice",
    sub: "Turn an accepted quote into an invoice in one click, record each payment as it comes in, and see what is still owed.",
    job: "remodel",
    pains: [
      { t: "Retyping quotes into invoices", d: "Double entry wastes time and causes billing errors." },
      { t: "Chasing payments", d: "Manual reminders are awkward and easy to forget." },
      { t: "Two tools, two bills", d: "Paying for separate quoting and invoicing apps." },
    ],
    features: [
      { t: "One-click invoicing", d: "Approved quote becomes an invoice with no retyping." },
      { t: "Deposit on the quote", d: "The deposit is agreed on the quote, so the first payment is no surprise." },
      { t: "Payment tracking", d: "Record each payment as it arrives and the balance updates." },
      { t: "Email the invoice", d: "Send the invoice PDF from the app and it is marked as sent." },
    ],
    faqs: [
      { q: "Can I do estimates and invoices in one place?", a: "Yes. On Pro, an accepted quote becomes an invoice in one tap, with the same lines and customer, so nothing is retyped." },
      { q: "How do clients pay?", a: "They pay you directly, by whatever method you already accept. You record each payment, by card, check, cash or transfer, and the invoice balance updates." },
      { q: "Can I change an invoice after it's created?", a: "The invoice is a copy of the accepted quote, so the agreed prices stay fixed. Record payments against it, send it again or void it if something was wrong." },
      { q: "Can I email the invoice?", a: "Yes. Send the invoice PDF to the customer from the app, and it is marked as sent." },
      { q: "Does it sync with accounting software?", a: "On the Team plan you can export invoices and customers as CSV files that QuickBooks Online imports. There is no live sync." },
      { q: "Which plan includes invoices?", a: "Invoices come with Pro and Team. The Free plan covers quotes, e-signature and branded PDFs." },
    ],
    related: ["quoting-software-for-small-business", "quote-management-software", "quoting-software-for-contractors", "service-quoting-software"],
    headings: { pains: "Where the money gets stuck between quote and invoice", features: "From accepted quote to recorded payment", faqs: "Invoicing questions" },
    example: {
      title: "An accepted quote becomes an invoice",
      intro: "A customer accepts a quote for two new interior doors and a drywall repair. One tap turns it into an invoice with the same lines.",
      lines: [["Interior door, prehung", 2, "ea", 420], ["Drywall hang & finish", 300, "sq ft", 3.5], ["Skilled carpenter", 8, "hr", 85], ["Site cleanup", 1, "lump", 250]],
      note: "Starter prices are illustrative. If the customer paid a 25% deposit of $705 when they signed, record it as a payment and the invoice shows $2,115 still owed.",
    },
    guide: {
      title: "How to go from quote to paid without retyping anything",
      body: [
        "Agree the deposit on the quote. When the deposit amount and terms are on the quote the customer signs, the first payment isn't a negotiation. Record it on the invoice when it arrives, and the balance updates.",
        "Invoice from the accepted quote, not from memory. The invoice copies the accepted lines and prices, including any add-ons the customer ticked, so what you bill is what they agreed to. Items and prices on an invoiced quote are locked, which protects both sides.",
        "Record payments as they come in. Card, check, cash or transfer: each payment goes on the invoice with its date, and the invoice moves from sent to partially paid to paid. Reports on the Team plan show what is still owed and how much is past due.",
        "Keep your books in step. Team plans export invoices and customers as CSV files that QuickBooks Online can import. If you only need quoting for now, start with [quoting software for small business](/quoting-software-for-small-business) and add invoices when you upgrade.",
      ],
    },
  },
  {
    slug: "quoting-software-for-small-business",
    keyword: "quoting software for small business",
    group: "quoting",
    nav: "Small business",
    title: "Quoting Software for Small Business",
    description:
      "Quoting software for small business. Create professional quotes in minutes, track approvals and invoice accepted work, with a free plan to start.",
    h1: "Quoting Software for Small Businesses That Want to Look Big",
    sub: "Professional quotes in minutes, tracked approvals, and faster payment. Start free, no credit card.",
    job: "landscape",
    pains: [
      { t: "Quotes in Word or Excel", d: "Templates break, totals go wrong, and branding looks off." },
      { t: "Forgotten follow-ups", d: "Quotes sent and never chased are revenue lost." },
      { t: "Paying for features you don't need", d: "Big CRM suites cost too much for simple quoting." },
    ],
    features: [
      { t: "Quote templates", d: "Branded templates you set up once." },
      { t: "Product & service library", d: "Save what you sell with prices and tax." },
      { t: "Follow-up reminders", d: "Automatic nudges for quotes awaiting approval." },
      { t: "Free plan", d: "Start free and upgrade only when you need more." },
    ],
    faqs: [
      { q: "Is it only for contractors?", a: "It's built with trades in mind but works for any small business that sends quotes." },
      { q: "Is there a free version?", a: "Yes. The free plan includes a set number of quotes each month." },
      { q: "Can I add my own tax rates?", a: "Yes. Set default and per-item tax rates." },
    ],
    related: ["free-quoting-software", "quote-and-invoice-software", "estimating-software-for-small-contractors", "quoting-app"],
  },
  {
    slug: "good-better-best-quoting-software",
    keyword: "good better best quoting software",
    group: "quoting",
    nav: "Good / better / best",
    title: "Good Better Best Quoting Software for Contractors",
    description:
      "Good better best quoting software: put up to four options on one quote, let the customer pick and sign, and the total follows their choice.",
    h1: "Good, Better, Best Quotes Your Customers Can Choose From",
    sub: "Put up to four versions of the job on one quote. The customer compares them side by side, picks one and signs.",
    job: "hvac",
    pains: [
      { t: "One price, one answer", d: "A single number gives the customer only yes or no, and no is easier." },
      { t: "Re-quoting for every change", d: "Writing a second quote because they wanted the better unit costs a day." },
      { t: "Upgrades never offered", d: "If the better option isn't on the page, the customer can't say yes to it." },
    ],
    features: [
      { t: "Up to four options", d: "Each option is a full set of sections and lines, so versions can differ as much as you need." },
      { t: "Shared tax, discount and deposit", d: "Set them once and every option uses them, so the totals compare fairly." },
      { t: "Pick and sign", d: "The customer taps the option they want and signs; the quote takes that option's lines and total." },
      { t: "Add-ons inside options", d: "Optional lines the customer can tick work inside each option, for extras like a smart thermostat." },
    ],
    faqs: [
      { q: "How many options can one quote have?", a: "Two to four. Each one is a complete version of the job with its own sections and lines." },
      { q: "Which plan includes options?", a: "Pro and Team. On Free you can send single-option quotes." },
      { q: "What does the customer see?", a: "Tabs for each option with its own total. They open the one they want, then accept and sign. You both get the signed PDF of the option they chose." },
      { q: "Can I name the options?", a: "Yes. Rename each tab, for example Standard, Premium and High efficiency, or Repair and Replace." },
      { q: "Do follow-up emails mention the options?", a: "Yes. On Pro, follow-up reminders show the price range across the options until the customer answers." },
    ],
    related: ["hvac-quoting-software", "quoting-software-for-contractors", "roofing-estimating-software", "sales-quoting-software"],
  },
  {
    slug: "quote-management-software",
    keyword: "quote management software",
    group: "quoting",
    nav: "Quote management",
    title: "Quote Management Software: Track Every Quote",
    description:
      "Quote management software to track every quote from draft to won. See what's pending, follow up on time and measure your win rate.",
    h1: "Quote Management Software to Track Every Quote to Won",
    sub: "See every quote's status at a glance: draft, sent, viewed, approved or lost. Follow up at the right moment.",
    job: "commercial",
    pains: [
      { t: "Quotes scattered", d: "Quotes in email, folders and notebooks." },
      { t: "No pipeline view", d: "You don't know how much work is pending." },
      { t: "Win rate unknown", d: "Without data, you can't improve your pricing." },
    ],
    features: [
      { t: "Status filters", d: "Filter every quote by draft, sent, viewed, accepted, declined or expired." },
      { t: "View tracking", d: "Know when clients open and re-open your quotes." },
      { t: "Decline reasons", d: "When a client declines online, they can tell you why." },
      { t: "Open pipeline", d: "The dashboard shows the total value of quotes waiting on an answer." },
    ],
    faqs: [
      { q: "Is this a CRM?", a: "It focuses on quotes. For simple client tracking with quoting, see our CRM with quoting page." },
      { q: "Can my team share one pipeline?", a: "Yes. On the Team plan everyone works from the same quotes, and Reports split results by person." },
      { q: "Can I export reports?", a: "Reports are on screen. You can export customers to CSV, and on the Team plan invoices too." },
    ],
    related: ["crm-with-quoting", "sales-quoting-software", "construction-quoting-software", "quote-and-invoice-software"],
  },
  {
    slug: "quoting-app",
    keyword: "quoting app",
    group: "quoting",
    nav: "Quoting app",
    title: "Quoting App: Create and Send Quotes From Your Phone",
    description:
      "A quoting app for tradespeople and builders. Create, send and get quotes signed from your phone, no download required.",
    h1: "The Quoting App That Fits in Your Pocket",
    sub: "Create a quote, send it by text, and get it signed while you're still talking to the client. No download required.",
    job: "plumbing",
    pains: [
      { t: "Quotes wait for the laptop", d: "By the time you're home, the client has called someone else." },
      { t: "Apps that need training", d: "Complicated apps never get used on site." },
      { t: "Storage on your phone", d: "Another heavy app to install and update." },
    ],
    features: [
      { t: "Quote from your price book", d: "Pick items, adjust quantities and send." },
      { t: "Send by text or email", d: "Clients open the quote on their phone instantly." },
      { t: "Sign on screen", d: "Clients sign with a finger, right there." },
      { t: "No install", d: "Runs in the browser; add to home screen in one tap." },
    ],
    faqs: [
      { q: "Do builders use it too?", a: "Yes. Builders use it for variations and small jobs on site." },
      { q: "iPhone or Android?", a: "Both. It works in any modern mobile browser." },
      { q: "Is there a free plan?", a: "Yes. The free plan is enough to try it on real jobs." },
    ],
    related: ["best-construction-estimating-app", "builders-quoting-software", "free-quoting-software", "quoting-software-for-contractors"],
  },
  {
    slug: "service-quoting-software",
    keyword: "service quoting software",
    group: "quoting",
    nav: "Service businesses",
    title: "Service Quoting Software for Field Service Businesses",
    description:
      "Service quoting software for field service businesses. Flat-rate pricing, maintenance contracts and fast on-site quotes for your techs.",
    h1: "Service Quoting Software for Field Service Teams",
    sub: "Flat-rate pricing your techs can quote on site, plus maintenance contracts that renew themselves.",
    job: "service",
    pains: [
      { t: "Techs quote differently", d: "Inconsistent prices confuse customers and cut margin." },
      { t: "Contracts expire quietly", d: "Maintenance agreements lapse without a renewal quote." },
      { t: "Office bottleneck", d: "Techs call the office for every price." },
    ],
    features: [
      { t: "Flat-rate price book", d: "Consistent prices for every common service." },
      { t: "Service agreements", d: "Quote a monthly or yearly agreement as its own line or as an optional add-on." },
      { t: "Duplicate to renew", d: "Copy last year's agreement, update the prices and resend in a minute." },
      { t: "Roles", d: "Techs quote as estimators while owners and admins keep control of settings and the team." },
    ],
    faqs: [
      { q: "Is it field service management software?", a: "It focuses on quoting and contracts. It works alongside your scheduling tool." },
      { q: "Which industries use it?", a: "HVAC, plumbing, electrical, cleaning, pest control and more." },
      { q: "Can I bundle services?", a: "Yes. Create service packages with a single price." },
    ],
    related: ["hvac-quoting-software", "plumbing-quoting-software", "quote-and-invoice-software", "landscape-estimating-software"],
  },
  {
    slug: "manufacturing-quoting-software",
    keyword: "manufacturing quoting software",
    group: "quoting",
    nav: "Manufacturing",
    title: "Manufacturing Quoting Software for Job Shops",
    description:
      "Manufacturing quoting software for job shops and fabricators. Price material, setup, run time and finishing as lines, and send quotes the same day.",
    h1: "Manufacturing Quoting Software for Job Shops and Fabricators",
    sub: "Price parts by material, setup, run time and finishing, and send RFQ responses the same day.",
    job: "manufacturing",
    pains: [
      { t: "RFQs pile up", d: "Slow quote turnaround loses orders to faster shops." },
      { t: "Setup costs buried", d: "Small runs lose money when setup isn't priced in." },
      { t: "Quantity breaks by hand", d: "Re-calculating 100 / 500 / 1,000 prices takes time." },
    ],
    features: [
      { t: "Quantity options", d: "Quote 100, 500 and 1,000 pieces as separate options on one quote and let the buyer pick." },
      { t: "Setup & run time", d: "Price setup once, run time per part." },
      { t: "Finishing operations", d: "Add anodizing, plating or painting per part." },
      { t: "Quote status", d: "See which quotes were opened, accepted or declined." },
    ],
    faqs: [
      { q: "How is this different from CPQ software?", a: "It's a lightweight manufacturing quoting tool. If you need product configuration rules, see our CPQ page." },
      { q: "Can I attach drawings?", a: "You can attach photos (PNG or JPG) to each line, for example a picture of the part. PDF drawings are not supported." },
      { q: "Does it handle material price changes?", a: "Yes. Update material costs and new quotes use them immediately." },
    ],
    related: ["cpq-software", "sales-quoting-software", "quote-management-software", "good-better-best-quoting-software"],
  },
  {
    slug: "sales-quoting-software",
    keyword: "sales quoting software",
    group: "quoting",
    nav: "Sales teams",
    title: "Sales Quoting Software for Faster Deals",
    description:
      "Sales quoting software that helps reps send accurate, on-brand quotes fast. One shared price list, consistent branding and e-signature.",
    h1: "Sales Quoting Software That Helps Reps Close Faster",
    sub: "Reps send accurate, on-brand quotes from one shared price list, with e-signature built in.",
    job: "sales",
    pains: [
      { t: "Off-brand quotes", d: "Every rep has their own template." },
      { t: "Unapproved discounts", d: "Deep discounts slip through without review." },
      { t: "Slow approvals", d: "Deals stall waiting for a manager to sign off." },
    ],
    features: [
      { t: "Approved price lists", d: "Reps quote from central, current pricing." },
      { t: "Roles", d: "Owners and admins manage the price book and settings; reps quote as estimators." },
      { t: "Quote templates", d: "One brand, one look, every quote." },
      { t: "E-signature", d: "Clients sign online; the deal closes faster." },
    ],
    faqs: [
      { q: "Does it work for B2B sales?", a: "Yes. It works for B2B services and product sales." },
      { q: "Can managers approve discounts?", a: "Not as an approval step. Managers can see every quote and Reports by person on the Team plan." },
      { q: "Does it replace a CRM?", a: "It focuses on quoting; see our CRM with quoting page for light client tracking." },
    ],
    related: ["cpq-software", "crm-with-quoting", "quote-management-software", "good-better-best-quoting-software"],
  },
  {
    slug: "cpq-software",
    keyword: "cpq software",
    group: "quoting",
    nav: "CPQ",
    title: "CPQ Software for Small and Mid-Size Teams",
    description:
      "Simple CPQ software for small and mid-size teams. Offer options and add-ons, price from one shared list and send quotes without an enterprise rollout.",
    h1: "CPQ Software Without the Enterprise Rollout",
    sub: "Offer options and add-ons from one shared price list and send accurate quotes without a long implementation project.",
    job: "sales",
    pains: [
      { t: "Enterprise CPQ is heavy", d: "Long implementations and consultants for basic quoting." },
      { t: "Pricing rules in heads", d: "Only one person knows how bundles are priced." },
      { t: "Configuration errors", d: "Incompatible options end up on signed quotes." },
    ],
    features: [
      { t: "Options and add-ons", d: "Put up to four options on one quote, plus add-ons the customer can tick." },
      { t: "One price list", d: "Everyone quotes from the same price book, so prices stay consistent." },
      { t: "Live totals", d: "Totals, tax, discount and deposit update as each line is added." },
      { t: "No consultants needed", d: "Import your price list from CSV and start quoting the same day." },
    ],
    faqs: [
      { q: "What does CPQ stand for?", a: "Configure, Price, Quote: choosing product options, pricing them correctly and producing the quote." },
      { q: "Does it have configuration rules?", a: "No. There are no automatic pricing or compatibility rules; you choose the lines and options yourself. If you need rules, a dedicated CPQ tool fits better." },
      { q: "Does it integrate with my CRM?", a: "Not directly. On the Team plan, signed webhooks can send quote events to tools like Zapier, which can pass them on." },
    ],
    related: ["sales-quoting-software", "manufacturing-quoting-software", "crm-with-quoting", "quote-management-software"],
  },
  {
    slug: "crm-with-quoting",
    keyword: "crm with quoting",
    group: "quoting",
    nav: "CRM with quoting",
    title: "CRM With Quoting Built In for Contractors",
    description:
      "Customer records with quoting built in. Keep every customer's details and quotes together, send quotes and follow up, without a bloated sales suite.",
    h1: "A Simple CRM With Quoting Built In",
    sub: "Keep customers and their quotes in one place, send quotes and follow up, without a bloated sales suite you'll never fully use.",
    job: "remodel",
    pains: [
      { t: "Leads lost in texts", d: "Enquiries spread across texts, email and voicemail." },
      { t: "CRM and quotes disconnected", d: "Copying client details between tools." },
      { t: "Big CRMs are overkill", d: "Paying for sales features a trade business doesn't need." },
    ],
    features: [
      { t: "Customer list", d: "Every customer with their contact details and job addresses." },
      { t: "Quote history", d: "Open a customer to see every quote you have sent them and where it stands." },
      { t: "Quote from a customer", d: "Start a new quote straight from the customer's page." },
      { t: "Automatic follow-ups", d: "Reminder emails go out 3 and 7 days after you send, until the customer answers." },
    ],
    faqs: [
      { q: "Is this a full CRM?", a: "No. It keeps customers, their quotes and follow-ups together. There is no lead inbox, task list or sales pipeline board." },
      { q: "Can I export my customers?", a: "Yes. Download your customer list as a CSV file at any time." },
      { q: "Does it replace my CRM?", a: "For many small trades businesses, yes. Larger sales teams may keep their CRM and use Quoteasily for quotes." },
    ],
    related: ["quote-management-software", "sales-quoting-software", "quoting-software-for-small-business", "cpq-software"],
  },
  {
    slug: "free-quoting-software",
    keyword: "free quoting software",
    group: "quoting",
    nav: "Free plan",
    title: "Free Quoting Software for Contractors and Small Business",
    description:
      "Free quoting software with professional templates, e-signature and tracking. No credit card required. Upgrade only when you need more.",
    h1: "Free Quoting Software That Doesn't Look Free",
    sub: "Professional quotes with e-signature and view tracking on the free plan. No credit card, no trial clock.",
    job: "painting",
    pains: [
      { t: "Free tools look cheap", d: "Watermarks and clunky templates hurt your image." },
      { t: "Trials that expire", d: "Fourteen days isn't enough to test on real jobs." },
      { t: "Hidden limits", d: "Free plans that block the features you need most." },
    ],
    features: [
      { t: "Free forever plan", d: "A monthly quote allowance, free with no time limit." },
      { t: "No watermark", d: "Your brand on your quotes, not ours." },
      { t: "E-signature included", d: "Clients sign online even on the free plan." },
      { t: "Upgrade anytime", d: "Unlock unlimited quotes and team features when ready." },
    ],
    faqs: [
      { q: "Is it really free?", a: "Yes. The free plan has a monthly quote limit and no time limit or credit card." },
      { q: "Does the free plan work on my phone?", a: "Yes. Quoteasily works in your phone's browser on the free plan." },
      { q: "What do paid plans add?", a: "Pro adds unlimited quotes, automatic follow-ups, good / better / best options and invoices. Team adds up to 5 users, reports and integrations. See pricing." },
    ],
    related: ["quoting-software-for-small-business", "quoting-app", "construction-estimating-software-for-small-business", "quote-and-invoice-software"],
  },
];

export const getPage = (slug: string) => PAGES.find((p) => p.slug === slug);

// Sentence-case a keyword for display, keeping acronyms upper-case
export const label = (k: string) =>
  k.replace(/^\w/, (c) => c.toUpperCase()).replace(/\b(hvac|ai|cpq|crm)\b/gi, (s) => s.toUpperCase());

// Append the brand only when the full title still fits in ~60 characters
export const pageTitle = (t: string) => (t.length + 13 <= 60 ? `${t} | Quoteasily` : t);
