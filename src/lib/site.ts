export const SITE = {
  name: "Quoteasily",
  url: "https://quoteasily.com",
  // Placeholder: point these at the real app once it exists.
  signupUrl: "https://app.quoteasily.com/signup",
  loginUrl: "https://app.quoteasily.com/login",
};

// Line items shown in the hero mockup, per job type: [item, qty, unit, unit price]
export type LineItem = [string, number, string, number];
export type Job = { client: string; title: string; items: LineItem[] };

export const JOBS = {
  electrical: {
    client: "Hartley Residence",
    title: "Panel upgrade, 200A",
    items: [
      ["200A main breaker panel", 1, "ea", 1450],
      ["Copper wire 2/0 AWG", 40, "ft", 9.5],
      ["Licensed electrician labor", 10, "hr", 95],
      ["Permit & inspection", 1, "ea", 275],
    ],
  },
  hvac: {
    client: "Ortega Family",
    title: "Ductless mini-split install",
    items: [
      ["18k BTU mini-split system", 1, "ea", 2350],
      ["Line set & disconnect", 1, "ea", 340],
      ["Install labor", 8, "hr", 110],
      ["Maintenance plan, 1 yr", 1, "ea", 189],
    ],
  },
  plumbing: {
    client: "Nguyen Residence",
    title: "Water heater replacement",
    items: [
      ["50 gal gas water heater", 1, "ea", 1180],
      ["Expansion tank & valves", 1, "ea", 165],
      ["Plumber labor", 5, "hr", 105],
      ["Haul-away old unit", 1, "ea", 85],
    ],
  },
  roofing: {
    client: "Calder Home",
    title: "Asphalt shingle re-roof",
    items: [
      ["Architectural shingles", 28, "sq", 142],
      ["Synthetic underlayment", 28, "sq", 22],
      ["Tear-off & disposal", 28, "sq", 65],
      ["Ridge vent", 42, "ft", 7],
    ],
  },
  landscape: {
    client: "Brooks Backyard",
    title: "Paver patio & planting",
    items: [
      ["Paver patio", 320, "sq ft", 16],
      ["Base gravel & sand", 6, "yd", 58],
      ["Shrubs, 5 gal", 12, "ea", 48],
      ["Crew labor", 16, "hr", 62],
    ],
  },
  painting: {
    client: "Patel Residence",
    title: "Interior repaint, 3 rooms",
    items: [
      ["Walls & ceilings", 1450, "sq ft", 2.1],
      ["Trim & doors", 180, "ft", 3.5],
      ["Premium paint", 9, "gal", 58],
      ["Prep & patching", 6, "hr", 55],
    ],
  },
  concrete: {
    client: "Mercer Property",
    title: "Driveway replacement",
    items: [
      ['4" concrete slab', 640, "sq ft", 9.25],
      ["Rebar & mesh", 640, "sq ft", 1.1],
      ["Demo & haul-off", 640, "sq ft", 2.4],
      ["Broom finish & sealing", 1, "ea", 380],
    ],
  },
  remodel: {
    client: "Alvarez Kitchen",
    title: "Kitchen remodel",
    items: [
      ["Shaker cabinets", 22, "ft", 310],
      ["Quartz countertop", 48, "sq ft", 78],
      ["Plumbing & electrical rough-in", 1, "ea", 3200],
      ["Demo & disposal", 1, "ea", 1400],
    ],
  },
  build: {
    client: "Lot 14, Ridgeview",
    title: "New build, 3 bed",
    items: [
      ["Foundation", 1, "ea", 28500],
      ["Framing package", 2100, "sq ft", 19],
      ["Roofing", 24, "sq", 420],
      ["Windows & doors", 1, "ea", 14800],
    ],
  },
  commercial: {
    client: "Northgate Offices",
    title: "Office fit-out, 2nd floor",
    items: [
      ["Metal stud partitions", 220, "ft", 48],
      ["Drywall & finish", 2400, "sq ft", 3.8],
      ["Drop ceiling", 1800, "sq ft", 5.2],
      ["Project management", 1, "ea", 4500],
    ],
  },
  service: {
    client: "Lakeside Dental",
    title: "Annual maintenance contract",
    items: [
      ["Quarterly site visit", 4, "ea", 180],
      ["Filters & parts kit", 4, "ea", 65],
      ["Emergency callout cover", 1, "yr", 240],
      ["Compliance report", 1, "ea", 120],
    ],
  },
  manufacturing: {
    client: "Vector Robotics",
    title: "Custom bracket batch",
    items: [
      ["6061 aluminum bracket", 500, "ea", 6.4],
      ["CNC setup", 1, "ea", 350],
      ["Anodizing", 500, "ea", 1.2],
      ["Freight", 1, "ea", 180],
    ],
  },
  sales: {
    client: "Brightline Logistics",
    title: "Annual plan bundle",
    items: [
      ["Pro seats", 12, "seat", 348],
      ["Onboarding package", 1, "ea", 1500],
      ["Premium support", 1, "yr", 2400],
      ["Volume discount", 1, "ea", -900],
    ],
  },
} satisfies Record<string, Job>;

export type JobKey = keyof typeof JOBS;
