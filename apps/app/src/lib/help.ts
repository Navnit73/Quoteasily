// How-to text for the "?" button in the header. One entry per screen; describe only what the screen really does.
export type Help = { title: string; intro: string; steps: string[]; tips?: string[] };

const ID = "[a-f0-9]{24}";

const HELP: [RegExp, Help][] = [
  [/^\/dashboard$/, {
    title: "Dashboard",
    intro: "Where your quotes stand today, and what to chase next.",
    steps: [
      "Open pipeline is the total of quotes you sent that the customer hasn't answered yet.",
      "Viewed means the customer opened the link but hasn't accepted or declined. These are the best ones to follow up on.",
      "Win rate counts accepted quotes out of all quotes the customer decided on.",
      "Tap any card or status row to open that list of quotes.",
      "Recent activity shows the latest quote events. Tap one to open the quote.",
    ],
    tips: ["Start a new quote any time with New quote in the sidebar, or the + button on your phone."],
  }],
  [/^\/quotes$/, {
    title: "Quotes",
    intro: "Every quote you've written, newest first.",
    steps: [
      "Search by quote title or number.",
      "Use the status chips (Draft, Sent, Viewed, Accepted, Declined, Expired) to narrow the list.",
      "Tap a quote to open it in the builder.",
      "Tap New quote to start a blank quote or one from a template.",
    ],
  }],
  [/^\/quotes\/new$/, {
    title: "New quote",
    intro: "Pick how to start. You can change everything afterwards.",
    steps: [
      "Blank quote starts empty. Add lines from your price book or type your own.",
      "From a template starts with sections, lines and terms already filled in.",
      "The quote opens in the builder and saves automatically as you type.",
    ],
  }],
  [new RegExp(`^/quotes/${ID}$`), {
    title: "Quote builder",
    intro: "Build the quote, check the price, then send it. Every change saves on its own.",
    steps: [
      "Fill in the quote title and pick the customer at the top.",
      "Tap Add item to add from your price book, an assembly, or a custom line.",
      "Quantities accept math, like 12*10 for a 12 by 10 room.",
      "Open a line to change its cost, markup, unit and tax, add a note for the customer, attach photos or mark it as an optional add-on.",
      "Use Add section to group lines (for example Demo, Install, Cleanup). Drag lines to reorder them.",
      "The totals bar shows subtotal, tax, discount, deposit and your margin. Tap it to edit tax, discount and deposit.",
      "Tap Preview to check the PDF, then Send to email the quote or share the customer link by text, WhatsApp or copy.",
    ],
    tips: [
      "Internal notes are never shown to the customer.",
      "If the quote was changed in another tab or device, the builder stops saving and asks you to reload, so nothing gets overwritten.",
      "Changing the scope or price of an accepted quote clears the acceptance and sets it back to Sent.",
    ],
  }],
  [new RegExp(`^/quotes/${ID}/preview$`), {
    title: "PDF preview",
    intro: "Exactly what your customer gets as a PDF.",
    steps: [
      "Switch between the Classic, Modern and Compact layouts.",
      "Download the PDF to print it or attach it yourself.",
      "Go back to the quote to make changes. The preview updates from the saved quote.",
    ],
  }],
  [new RegExp(`^/quotes/${ID}/activity$`), {
    title: "Quote activity",
    intro: "Everything that happened to this quote, in order.",
    steps: [
      "See when the quote was created, sent, viewed, accepted or declined.",
      "When the customer accepts, the acceptance record shows who signed, when, and from which device and IP address.",
      "Customer comments sent from the quote page appear here too.",
    ],
  }],
  [/^\/customers$/, {
    title: "Customers",
    intro: "The people and companies you quote for.",
    steps: [
      "Search by name, email, phone or company.",
      "Tap Add customer to save someone new. You can also add customers right from the quote builder.",
      "Tap a customer to see their details and every quote you've sent them.",
    ],
  }],
  [new RegExp(`^/customers/${ID}$`), {
    title: "Customer",
    intro: "One customer's details and their quotes.",
    steps: [
      "Edit contact details and the address, then tap Save customer.",
      "Notes are private and never shown to the customer.",
      "Tap New quote to start a quote for this customer.",
      "Delete customer removes them for good.",
    ],
  }],
  [/^\/price-book$/, {
    title: "Price book",
    intro: "Your materials, labor and services, with what they cost you and what you charge.",
    steps: [
      "Tap Add item and set the name, unit and your cost. Then enter either a markup or a sell price, and the other one updates.",
      "Mark items as taxable or not, and group them by category.",
      "Turn off Active to hide an item from quote search without deleting it.",
      "Import CSV adds many items at once. Use the columns name, unit, unitCost, unitPrice, taxable and category.",
      "Export CSV downloads your whole price book.",
    ],
    tips: ["Changing a price here doesn't change quotes you already wrote."],
  }],
  [/^\/assemblies$/, {
    title: "Assemblies",
    intro: "Bundles of lines you often quote together.",
    steps: [
      "Tap an assembly to see the lines inside it.",
      "In the quote builder, tap Add item, then Assemblies, to add all its lines in one go.",
    ],
    tips: ["Assemblies come with your trade pack. Building your own is coming in a later update."],
  }],
  [/^\/templates$/, {
    title: "Templates",
    intro: "Ready-made quotes with sections, lines and terms already filled in.",
    steps: [
      "Look through the templates that came with your trade pack.",
      "Tap New quote, then From a template, to start a quote from one.",
    ],
  }],
  [/^\/settings\/business$/, {
    title: "Business & branding",
    intro: "What appears on every quote, and the defaults new quotes start with.",
    steps: [
      "Business: your name, phone, the email customers reply to, address, license number and tax ID.",
      "Branding: upload your logo (PNG or JPG), pick a brand color and choose the default PDF layout.",
      "Quote defaults: tax rate, markup, deposit, how many days a quote stays valid, and your standard terms.",
      "Tap Save settings when you're done.",
    ],
    tips: ["Only owners and admins can change these settings."],
  }],
  [/^\/settings\/[a-z-]+$/, {
    title: "Settings",
    intro: "Use the tabs to move between settings sections.",
    steps: [
      "Business & branding is where you set your details, logo and quote defaults.",
      "Sections marked as coming later aren't available yet.",
    ],
  }],
];

export const helpFor = (path: string) => HELP.find(([re]) => re.test(path))?.[1];
